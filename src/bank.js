import * as T from "three";
// Visual cues along the break in slope. The positions are tied to the terrain
// and the upper parking perimeter. Masonry and rails are schematic.
export function makeBank(H) {
  const bank = new T.Group();
  const faces = [],
    color = [];
  const paint = new T.Color();
  function quad(a, b, c, d, fill) {
    faces.push(...a, ...b, ...c, ...b, ...d, ...c);
    paint.setHex(fill);
    for (let i = 0; i < 6; i++) color.push(...paint.toArray());
  }
  // First crossing of an elevation on a section from west to east.
  function edge(z, y) {
    let lo = 51,
      hi = 137;
    for (let i = 0; i < 14; i++) {
      const x = (lo + hi) / 2;
      if (H(x, z) > y) lo = x;
      else hi = x;
    }
    return (lo + hi) / 2;
  }
  function masonry(start, end, base, height) {
    const level = (z) => Math.min(1, (z - start) / 4, (end - z) / 4);
    function row(z, f, yShift = 0, lip = 0) {
      const h = height * level(z);
      const y = base + f * h;
      // Inset at the top, partially embedded appurtenance at the toe.
      const x =
        edge(z, base + 0.32) + 0.42 - f * Math.min(0.68, h * 0.125) + lip;
      return [x, y + yShift, z];
    }
    const courses = Math.ceil(height / 0.59);
    for (let z = start; z < end - 0.001; z += 0.5) {
      const next = Math.min(end, z + 0.5);
      const strip = (u, v, col, offset = 0) =>
        quad(
          row(z, u, 0, offset),
          row(next, u, 0, offset),
          row(z, v, 0, offset),
          row(next, v, 0, offset),
          col,
        );
      for (let j = 0; j < courses; j++) {
        strip(j / courses, (j + 0.88) / courses, j % 2 ? 0xab9f8a : 0xb4a894);
        strip((j + 0.88) / courses, (j + 1) / courses, 0x928d7e);
      }
      for (const k of [z, next]) {
        const a = row(k, 1);
        if (!Number.isFinite(a[0])) throw Error("Invalid bank profile");
      }
      quad(
        row(z, 0, -1.2),
        row(next, 0, -1.2),
        row(z, 0),
        row(next, 0),
        0x9a8e7c,
      );
      quad(
        row(z, 1),
        row(next, 1),
        row(z, 1, 0.23),
        row(next, 1, 0.23),
        0xe6dec9,
      );
      function capAt(q) {
        const r = row(q, 1, 0.23);
        return [Math.min(r[0] - 0.42, edge(q, r[1] + 0.32)), r[1], q];
      }
      quad(
        row(z, 1, 0.23),
        row(next, 1, 0.23),
        capAt(z),
        capAt(next),
        0xbac889,
      );
    }
  }
  masonry(-39, -11, 89.45, 2.75);
  masonry(-10, 10, 89.37, 2.6);
  masonry(30, 58, 89.42, 2.75);
  masonry(66, 106, 90.74, 5.4);
  masonry(108, 141, 90.46, 3.1);
  const surf = new T.BufferGeometry();
  surf.setAttribute("position", new T.Float32BufferAttribute(faces, 3));
  surf.setAttribute("color", new T.Float32BufferAttribute(color, 3));
  surf.computeVertexNormals();
  const walls = new T.Mesh(
    surf,
    new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true }),
  );
  walls.receiveShadow = walls.castShadow = true;
  bank.add(walls);
  const segments = [];
  const V = T.Vector3;
  function beam(a, b, w, h, c) {
    const d = b.clone().sub(a),
      len = d.length();
    const lateral = new V().crossVectors(d, new V(0, 1, 0)).normalize();
    d.normalize();
    const up = new V().crossVectors(lateral, d);
    const p = a.clone().lerp(b, 0.5);
    segments.push([
      new T.Matrix4()
        .makeBasis(d, up, lateral)
        .scale(new V(len + 0.015, h, w))
        .setPosition(p),
      c,
    ]);
  }
  // Curb and protective railing beside the upper edge of the road.
  function ledge(poly) {
    for (let i = 1; i < poly.length; i++) {
      const [x, z] = poly[i - 1],
        [u, v] = poly[i];
      let prev;
      const n = Math.ceil(Math.hypot(u - x, v - z) / 2.45);
      for (let k = 0; k <= n; k++) {
        const a = x + ((u - x) * k) / n,
          b = z + ((v - z) * k) / n;
        const p = new V(a, H(a, b) + 0.16, b);
        segments.push([
          new T.Matrix4()
            .makeScale(0.105, 1.4, 0.105)
            .setPosition(a, p.y + 0.39, b),
          0x496358,
        ]);
        if (prev) {
          beam(prev, p, 0.55, 0.46, 0xe9e2d0);
          for (let j of [0.48, 1.02])
            beam(
              prev.clone().setY(prev.y + j),
              p.clone().setY(p.y + j),
              0.1,
              0.085,
              0x385f52,
            );
        }
        prev = p;
      }
    }
  }
  ledge([
    [55, -49],
    [55, -28],
    [56, -10],
    [58.5, 0],
    [63.3, 11.5],
    [65.3, 19.1],
  ]);
  ledge([
    [68.8, 29.5],
    [74.5, 53],
    [85.55, 97],
    [101.98, 162.1],
  ]);
  ledge([
    [102.05, 162.14],
    [95.6, 163.6],
    [83.9, 165.9],
  ]);
  const rail = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshLambertMaterial(),
    segments.length,
  );
  segments.forEach(([m, c], i) => {
    rail.setMatrixAt(i, m);
    rail.setColorAt(i, new T.Color(c));
  });
  rail.castShadow = rail.receiveShadow = true;
  bank.add(rail);
  return bank;
}
