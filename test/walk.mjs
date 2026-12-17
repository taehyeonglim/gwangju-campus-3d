import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const data = (path) =>
  JSON.parse(readFileSync(new URL("../src/" + path, import.meta.url), "utf8"));
const legs = data("walk.json");
const heights = data("map.json").h;
const distance = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);

// Sample the actual two triangular faces of each PlaneGeometry cell.
// The diagonal between the north-east and south-west vertices matters here.
function ground(x, z) {
  const a = (x + 268) / 4,
    b = (z + 376) / 4,
    i = Math.floor(a) + 126 * Math.floor(b);
  const u = a % 1,
    v = b % 1;
  return (
    (heights[u + v <= 1 ? i : i + 127] * Math.abs(1 - u - v) +
      heights[i + 1] * Math.min(u, 1 - v) +
      heights[i + 126] * Math.min(v, 1 - u)) /
    10
  );
}
let samples = 0,
  clearance = Infinity;
for (const leg of legs) {
  const { p, flights, landing, width } = leg;
  assert(width > 0);
  for (let i = 1; i < p.length; i++) {
    const [x, z, y] = p[i - 1],
      [x2, z2, y2] = p[i];
    const length = distance(p[i - 1], p[i]);
    assert(length > 0);
    const count = flights.reduce((sum, n) => sum + n, 0);
    const depth = count ? (length - (flights.length - 1) * landing) / count : 0;
    const rise = count ? (y2 - y) / count : 0;
    if (count) {
      assert.equal(p.length, 2);
      assert(depth > 0 && rise > 0);
      assert(flights.every((n) => Number.isInteger(n) && n > 0));
      console.log(
        leg.label,
        count +
          " risers, " +
          (flights.length - 1) +
          " landings, " +
          ((180 * Math.atan(rise / depth)) / Math.PI).toFixed(1) +
          "°",
      );
    }
    const n = Math.ceil(length / 0.1);
    for (let j = 0; j <= n; j++) {
      const t = j / n;
      let top = y + (y2 - y) * t;
      if (count) {
        let d = 0;
        top = y;
        for (const m of flights) {
          top += rise * Math.max(0, Math.min(m, (length * t - d) / depth));
          d += m * depth + landing;
        }
      }
      for (let k = -8; k <= 8; k++) {
        const offset = (width * k) / 16;
        const terrain = ground(
          x + t * (x2 - x) - (offset * (z2 - z)) / length,
          z + t * (z2 - z) + (offset * (x2 - x)) / length,
        );
        // A ramp through the tread nosings is a lower bound for the step surfaces.
        const gap = top + 0.24 - terrain;
        assert(
          gap > 0.04,
          leg.label +
            " intersects terrain near " +
            (t * length).toFixed(2) +
            " m",
        );
        assert(
          gap < (count ? 1.7 : 1.42),
          leg.label + " needs a deeper foundation",
        );
        clearance = Math.min(gap, clearance);
        samples++;
      }
    }
  }
}
console.log(
  samples +
    " surface samples, minimum clearance " +
    clearance.toFixed(2) +
    " m",
);
for (const [route, expected] of [
  [legs.slice(0, 9), 381],
  [legs.filter((_, i) => i !== 8), 403],
]) {
  let length = 0;
  route.forEach(({ p }, i) => {
    if (i > 0) assert.deepEqual(route[i - 1].p.at(-1), p[0]);
    for (let j = 1; j < p.length; j++) length += distance(p[j - 1], p[j]);
  });
  assert.equal(Math.round(length), expected);
  assert.equal(route[0].p[0][2], 80);
  assert.equal(route.at(-1).p.at(-1)[2], 105);
  console.log(route.at(-1).label, length.toFixed(1) + " m, +25 m");
}

// Regression checks on the unscaled model. The field is a level area, with a
// pronounced east-facing bank rather than a smooth rise over all of campus.
const elevation = (x, z) => Math.round(ground(x, z));
assert.equal(heights.length, 126 * 201);
assert(heights.every(Number.isFinite));
const gate = elevation(181, -174);
assert.equal(gate, 80);
const plateau = elevation(5, 138);
assert.equal(plateau - gate, 25);
for (let z = 88; z <= 180; z += 4)
  for (let x = -24; x <= 32; x += 4) assert.equal(ground(x, z), plateau);
const landmarks = new Map([
  ["호심관", 105],
  ["인성관", 89],
  ["전산관", 90],
]);
for (const [name, poly, _, site] of data("map.json").build) {
  if (!landmarks.has(name)) continue;
  const mid = (axis) => {
    const a = poly.map((p) => p[axis]);
    return (Math.min(...a) + Math.max(...a)) / 2;
  };
  assert.equal(elevation(mid(0), mid(1)), landmarks.get(name));
  assert.equal(site, landmarks.get(name));
  landmarks.delete(name);
}
assert.equal(landmarks.size, 0);
for (const [z, crest, toe, fall] of [
  [28, 68, 104, 16],
  [44, 72, 108, 16],
  [80, 80, 92, 15],
  [88, 80, 92, 15],
  [96, 84, 96, 15],
  [124, 92, 116, 15],
]) {
  const drop = ground(crest, z) - ground(toe, z);
  assert(Math.abs(drop - fall) < 0.4, "Unexpected grade at " + z);
  for (let x = crest; x < toe; x += 4) assert(ground(x, z) >= ground(x + 4, z));
}
console.log(
  "Level playing field, gate, upper and lower sites, and six cross-sections passed",
);
