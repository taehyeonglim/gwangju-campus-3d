import { makeBank } from "./bank.js";
import { makeSection } from "./section.js";
import { buildWalk } from "./walk.js";
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import D from "./map.json";
const $ = (s) => document.querySelector(s),
  el = (id) => $("#" + id),
  V = T.Vector3;
const icons = {
  walk: "M14 4a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0 M5 13l2-4 5-2 3 5 4 1M12 8l-2 7 5 2 2 5M10 15l-1 3-4 4",
  cube: "M12 2 2 7v10l10 5 10-5V7Z M2 7l10 5 10-5M12 12v10",
  hill: "m2 19 8-15 5 9 3-5 5 11Z M7 10l3 2 3-2",
  search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6",
  plus: "M4 12h16M12 4v16",
  minus: "M4 12h16",
  home: "M2 11 12 2l10 9M5 9v12h5v-7h4v7h5V9",
  tag: "M3 3h9l10 10-9 9L3 12Z M9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0",
  flat: "M3 4h18v16H3zM9 4v16M15 4v16",
  chart: "M3 4v16h18M6 15l5-6 4 3 6-8",
  arrow: "m9 6 6 6-6 6",
  close: "M6 6l12 12M6 18 18 6",
  info: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6M12 7v.5",
};
const icon = (n) =>
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="' +
  icons[n] +
  '"/></svg>';
document.querySelectorAll("[data-i]").forEach((b) => {
  b.insertAdjacentHTML("afterbegin", icon(b.dataset.i));
  if (b.title) b.setAttribute("aria-label", b.title);
});
const canvas = el("map"),
  scene = new T.Scene(),
  camera = new T.OrthographicCamera(-500, 500, 400, -400, 1, 3000);
if (!canvas.getContext("webgl2", { alpha: true, antialias: true })) {
  el("detail").hidden = false;
  el("detail").innerText =
    "3D 지도를 보려면 WebGL 2를 지원하는 브라우저에서 하드웨어 가속을 켜 주세요.";
  throw Error("WebGL2 required");
}
const r = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
r.setPixelRatio(Math.min(devicePixelRatio, 2));
r.shadowMap.enabled = true;
r.shadowMap.type = T.PCFSoftShadowMap;
r.shadowMap.autoUpdate = false;
r.shadowMap.needsUpdate = true;
const sun = new T.DirectionalLight(0xfff4df, 2.12);
sun.position.set(-260, 720, 445);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, {
  left: -540,
  right: 540,
  top: 550,
  bottom: -550,
  near: 100,
  far: 1700,
});
sun.shadow.normalBias = 0.45;
sun.shadow.bias = -0.00022;
scene.add(sun, new T.HemisphereLight(0xf3faff, 0xe4d6c0, 1.72));
let seed = 941,
  rand = () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
const clamp = (a, b, c) => Math.max(b, Math.min(a, c)),
  mix = (a, b, t) => a + (b - a) * t;
// Sample the same triangular faces as the terrain mesh. A bilinear surface
// can diverge from the actual cut at the sharp crest behind Jeonsan Hall.
function H(x, z) {
  const u = clamp((x + 268) / 4, 0, 125),
    v = clamp((z + 376) / 4, 0, 200);
  const col = Math.min(124, Math.floor(u)),
    row = Math.min(199, Math.floor(v));
  const a = u - col,
    b = v - row,
    i = col + 126 * row,
    h = D.h;
  return (
    (a + b <= 1
      ? h[i] * (1 - a - b) + h[i + 1] * a + h[i + 126] * b
      : h[i + 127] * (a + b - 1) + h[i + 1] * (1 - b) + h[i + 126] * (1 - a)) /
    10
  );
}
const ground = new T.PlaneGeometry(500, 800, 125, 200)
  .rotateX(-Math.PI / 2)
  .translate(-18, 0, 24);
const pos = ground.attributes.position;
for (let i = 0; i < pos.count; i++) pos.setY(i, D.h[i] / 10);
ground.computeVertexNormals();
const make = (geo, mat, parent = scene) => {
  let mesh = new T.Mesh(geo, mat);
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
};
const lam = (color, opts) => new T.MeshLambertMaterial({ color, ...opts });
function paint(alt) {
  let cv = document.createElement("canvas");
  cv.width = 1500;
  cv.height = 2400;
  let g = cv.getContext("2d");
  g.scale(3, 3);
  g.translate(268, 376);
  function line(p, col, w, fill = false) {
    g.beginPath();
    p.forEach(([x, z]) => g.lineTo(x, z));
    if (fill) {
      g.closePath();
      g.fillStyle = col;
      g.fill();
    }
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = col;
      g.stroke();
    }
  }
  const poly = (p, col) => line(p, col, 0, true);
  const circle = (x, y, r, c, w) => {
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    if (w) {
      g.lineWidth = w;
      g.strokeStyle = c;
      g.stroke();
    } else {
      g.fillStyle = c;
      g.fill();
    }
  };
  g.lineJoin = "round";
  g.lineCap = "round";
  if (!alt) {
    g.fillStyle = "#bbd19e";
    g.fillRect(-268, -376, 500, 800);
    poly(D.boundary, "#c3d99e");
    for (let [x, y, h] of D.trees) circle(x, y, h * 0.64, "#517c4426");
    for (let [n, p] of D.build) line([...p, p[0]], "#dedac7", 10);
    for (let p of D.parking) {
      poly(p, "#a9b1b2");
      g.save();
      g.clip();
      g.translate(...p[0]);
      g.rotate(-0.15);
      for (let j = -160; j < 160; j += 16)
        for (let i = -100; i < 100; i += 3) {
          line(
            [
              [i, j],
              [i, j + 5],
              [i + 3, j + 5],
            ],
            "#f7f4e6",
            0.24,
          );
          if (rand() < 0.32) {
            g.fillStyle = [
              "#e2e8e7",
              "#667780",
              "#faf8f1",
              "#65717b",
              "#9b6460",
            ][Math.floor(5 * rand())];
            g.fillRect(i + 0.5, j + 0.4, 2, 4);
          }
        }
      g.restore();
    }
  } else {
    const ramp = ["#317da0", "#59bba9", "#d7df90", "#f4b569", "#bd5342"].map(
      (c) => new T.Color(c),
    );
    let im = g.createImageData(cv.width, cv.height),
      c = new T.Color();
    for (let y = 0, k = 0; y < cv.height; y++)
      for (let x = 0; x < cv.width; x++) {
        let h = H(x / 3 - 268, y / 3 - 376),
          v = clamp((h - 70) / 17.5, 0, 3.999),
          i = Math.floor(v);
        c.copy(ramp[i])
          .lerp(ramp[i + 1], v - i)
          .convertLinearToSRGB();
        im.data[k++] = c.r * 255;
        im.data[k++] = c.g * 255;
        im.data[k++] = c.b * 255;
        im.data[k++] = 255;
      }
    g.putImageData(im, 0, 0);
  }
  g.globalAlpha = alt ? 0.52 : 1;
  for (let edge of [true, false])
    for (let [p, w] of D.roads)
      line(p, edge ? "#edebdc" : "#919c9d", w + (edge ? 3 : 0));
  for (let [p, w] of D.roads)
    if (w > 9) {
      g.setLineDash([5, 4]);
      line(p, "#f9f4d8", 0.6);
      g.setLineDash([]);
    }
  for (let [sport, p] of D.fields) {
    if (sport === "track") {
      poly(p, "#c97a61");
      line([...p, p[0]], "#f5c7ae", 0.65);
      continue;
    }
    let soccer = sport === "soccer";
    poly(p, soccer ? "#68a46a" : "#52978d");
    if (soccer) {
      g.save();
      g.translate(-26, 86);
      g.rotate(0.026);
      for (let i = 0; i < 10; i += 2) {
        g.fillStyle = "#7db475";
        g.fillRect(0, i * 10, 64, 10);
      }
      g.lineWidth = 0.68;
      g.strokeStyle = "white";
      g.strokeRect(2, 2, 60, 96);
      g.strokeRect(14, 2, 36, 15);
      g.strokeRect(14, 83, 36, 15);
      g.strokeRect(24, 2, 16, 5);
      g.strokeRect(24, 93, 16, 5);
      circle(32, 50, 8.5, "white", 0.7);
      line(
        [
          [2, 50],
          [62, 50],
        ],
        "white",
        0.7,
      );
      g.restore();
    } else {
      line([...p, p[0]], "#fff", 0.5);
      if (p.length == 4)
        line(
          [0, 3].map((i) => [
            (p[i][0] + p[i == 0 ? 1 : 2][0]) / 2,
            (p[i][1] + p[i == 0 ? 1 : 2][1]) / 2,
          ]),
          "white",
          0.4,
        );
    }
  }
  g.globalAlpha = 1;
  if (alt) {
    g.setLineDash([5, 3]);
    line([...D.boundary, D.boundary[0]], "#fff", 1.4);
  }
  let tex = new T.CanvasTexture(cv);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
// Darker ground on the banks separates the two level sites even in full sun.
const slopes = [];
for (let i = 0; i < pos.count; i++) {
  const x = pos.getX(i),
    z = pos.getZ(i);
  const g =
    Math.hypot(H(x + 2, z) - H(x - 2, z), H(x, z + 2) - H(x, z - 2)) / 4;
  const v = clamp((g - 0.1) * 1.55, 0, 1);
  slopes.push(1 - 0.58 * v, 1 - 0.33 * v, 1 - 0.39 * v);
}
ground.setAttribute("color", new T.Float32BufferAttribute(slopes, 3));
const baseMap = paint(false),
  land = make(ground, lam(0xffffff, { map: baseMap, vertexColors: true }));
let heat;
const wall = [],
  colors = [];
function side(i, j) {
  const a = new V().fromBufferAttribute(pos, i),
    b = new V().fromBufferAttribute(pos, j);
  let u = a.y,
    v = b.y;
  for (const [low, col] of [
    [2, "#879967"],
    [4, "#cabc9f"],
    [10, "#d6cfb9"],
    [11, "#c0b699"],
    [999, "#ded9c9"],
  ]) {
    let y = Math.max(57, a.y - low),
      z = Math.max(57, b.y - low);
    wall.push(
      a.x,
      u,
      a.z,
      b.x,
      v,
      b.z,
      a.x,
      y,
      a.z,
      a.x,
      y,
      a.z,
      b.x,
      v,
      b.z,
      b.x,
      z,
      b.z,
    );
    for (let k = 0; k < 6; k++) colors.push(...new T.Color(col).toArray());
    u = y;
    v = z;
  }
}
for (let i = 0; i < 125; i++) {
  side(i, i + 1);
  side(25200 + i, 25201 + i);
}
for (let i = 0; i < 25200; i += 126) {
  side(i, i + 126);
  side(i + 125, i + 251);
}
let sides = new T.BufferGeometry();
sides.setAttribute("position", new T.Float32BufferAttribute(wall, 3));
sides.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
sides.computeVertexNormals();
const cliff = make(
  sides,
  lam(0xffffff, { vertexColors: true, side: T.DoubleSide }),
);
const shadow = make(
  new T.PlaneGeometry(2000, 2000).rotateX(-Math.PI / 2),
  new T.ShadowMaterial({ opacity: 0.115 }),
);
shadow.position.y = 49;
land.castShadow = true;
land.material.shadowSide = T.DoubleSide;
const contour = [];
for (let k = 0; k < ground.index.count; k += 3) {
  const tri = [0, 1, 2].map((j) =>
    new V().fromBufferAttribute(pos, ground.index.array[k + j]),
  );
  for (let h = 70; h <= 140; h += 5)
    tri.forEach((a, i) => {
      let b = tri[(i + 1) % 3];
      if (a.y < h != b.y < h)
        contour.push(
          mix(a.x, b.x, (h - a.y) / (b.y - a.y)),
          h + 0.32,
          mix(a.z, b.z, (h - a.y) / (b.y - a.y)),
        );
    });
}
const cg = new T.BufferGeometry();
cg.setAttribute("position", new T.Float32BufferAttribute(contour, 3));
const contours = new T.LineSegments(
  cg,
  new T.LineBasicMaterial({
    color: 0x293e37,
    transparent: true,
    opacity: 0.46,
  }),
);
scene.add(contours);
contours.visible = false;
const trees = new T.Group();
scene.add(trees);
function instances(geo, list, parent) {
  let mesh = new T.InstancedMesh(geo, lam(0xffffff), list.length),
    obj = new T.Object3D();
  list.forEach(([x, y, z, w, h, d, angle, col], i) => {
    obj.position.set(x, y, z);
    obj.rotation.y = angle;
    obj.scale.set(w, h, d);
    obj.updateMatrix();
    mesh.setMatrixAt(i, obj.matrix);
    mesh.setColorAt(i, new T.Color(col));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
const crowns = [],
  trunks = [],
  pines = [];
for (let [x, z, h] of D.trees) {
  let y = H(x, z),
    w = h * (0.29 + rand() * 0.19);
  trunks.push([x, y + h * 0.16, z, 0.7, h * 0.65, 0.7, 0, "#856a4a"]);
  if (rand() < 0.22)
    pines.push([
      x,
      y + h * 0.56,
      z,
      w * 0.82,
      h,
      w * 0.82,
      rand() * 6,
      "#39765b",
    ]);
  else
    crowns.push([
      x,
      y + h * 0.65,
      z,
      w,
      h * 0.46,
      w,
      rand() * 6,
      [
        "#6b995a",
        "#84ae59",
        "#9ab962",
        "#478663",
        "#71a76a",
        "#abc36c",
        "#418364",
      ][Math.floor(rand() * 7)],
    ]);
}
instances(new T.DodecahedronGeometry(1), crowns, trees);
instances(new T.BoxGeometry(), trunks, trees);
instances(new T.ConeGeometry(1, 1, 7), pines, trees);
const objects = [],
  places = [],
  arch = new T.Group();
scene.add(arch);
function place(n, x, z, h) {
  const a = document.createElement("button");
  a.className = "pin" + (["정문", "후문"].includes(n) ? " gate" : "");
  a.innerText = n;
  el("labels").append(a);
  const item = { n, x, z, h, a };
  a.onclick = () => (alt ? measure(item.x, item.z) : select(item));
  places.push(item);
  return item;
}
const gate = place("정문", 181, -174, 12),
  stadium = place("종합운동장", 5, 138, 0);
const fountain = place("분수대", -5, -181, 7);
place("정문주차장", 120, -200, 0);
place("후문", 142, 183, 0);
const poolY = H(-5, -181);
for (let [radius, ht, col] of [
  [9, 1.2, "#eee6cd"],
  [8, 0.3, "#59b8da"],
  [2, 1, "#f5e6d2"],
  [0.7, 6, "#bd8853"],
]) {
  let piece = make(
    new T.CylinderGeometry(radius, radius, ht, 32),
    lam(col),
    arch,
  );
  piece.userData.foundation = poolY;
  piece.position.set(
    -5,
    poolY + ht / 2 + (radius == 9 ? -0.6 : radius == 8 ? 0.6 : 0.9),
    -181,
  );
  piece.userData.place = fountain;
  objects.push(piece);
}
let fixtures = [];
for (let z of [-191, -178, -162]) {
  fixtures.push(
    [181, H(181, z) + 5, z, 5, 12, 4, 0, "#b97c62"],
    [181, H(181, z) + 11, z, 6, 1, 5, 0, "#fff2db"],
  );
}
fixtures.push([181, 89, -176, 3, 1.5, 32, 0, "#eadcc5"]);
const gates = instances(new T.BoxGeometry(), fixtures, arch);
gates.userData.place = gate;
objects.push(gates);
for (let [n, p, f, y] of D.build) {
  let center = new T.Shape(p.map(([x, z]) => new T.Vector2(x, -z))),
    tower = f >= 15,
    height = f * 3.65 + 1;
  let box = new T.Box2()
    .setFromPoints(p.map(([x, z]) => new T.Vector2(x, z)))
    .getCenter(new T.Vector2());
  let item =
    n === "행정관 타워"
      ? places.find((q) => q.n === "행정관")
      : place(n, box.x, box.y, height);
  if (n === "행정관 타워")
    Object.assign(item, { x: box.x, z: box.y, h: height });
  let geo = new T.ExtrudeGeometry(center, {
    depth: height + 8,
    bevelEnabled: false,
  }).rotateX(-Math.PI / 2);
  let body = make(
    geo,
    lam(n === "호심기념도서관" ? "#e0d9c9" : tower ? "#a05a48" : "#bd7d61"),
    arch,
  );
  body.position.y = y - 8;
  body.castShadow = true;
  let details = [];
  for (let i = 0; i < p.length; i++) {
    let [x, z] = p[i],
      [u, v] = p[(i + 1) % p.length],
      length = Math.hypot(x - u, z - v),
      rot = -Math.atan2(v - z, u - x);
    function strip(t, level, width, high, depth, color) {
      details.push([
        mix(x, u, t),
        y + level,
        mix(z, v, t),
        width,
        high,
        depth,
        rot,
        color,
      ]);
    }
    strip(0.5, height + 0.45, length + 0.6, 1, 0.95, "#fff5db");
    strip(0.5, height - 1.2, length, 0.56, 0.72, "#e9d8bd");
    strip(0.5, 0.7, length, 1.6, 0.55, "#d7cfbb");
    let count = Math.floor(length / 3.75);
    if (count < 1) continue;
    for (let j = 0; j < count; j++) {
      let t = (j + 0.5) / count;
      if (j % 3 === 0)
        strip(j / count, height * 0.5, 0.54, height, 1, "#efd7b7");
      for (let k = 0; k < f; k++) {
        let win = k === 0 && j === Math.floor(count / 2);
        strip(
          t,
          k * 3.65 + (win ? 1.62 : 2.23),
          (length / count) * (tower ? 0.76 : 0.68),
          win ? 3.2 : 1.88,
          0.38,
          rand() > 0.24 ? "#476476" : "#739099",
        );
      }
    }
    if (tower && length > 14)
      for (let j = 0; j <= length - 2; j += 12) {
        strip((j + 1) / length, height + 1.55, 1.7, 3.3, 1.8, "#f3e3cf");
        strip((j + 1) / length, height + 3.4, 1, 0.8, 1, "#f4edde");
      }
  }
  if (
    n === "호심관" ||
    n === "행정관 타워" ||
    n === "호심기념도서관" ||
    n === "성실관" ||
    n === "매원관"
  ) {
    details.push(
      [box.x, y + height + 1.5, box.y, 12, 3, 7, 0, "#e6decb"],
      [box.x, y + height + 3.25, box.y, 13, 0.6, 8, 0, "#a3b3b0"],
    );
  }
  let roof = make(
    new T.ShapeGeometry(center).rotateX(-Math.PI / 2),
    lam(
      ["진월관", "예술관"].includes(n)
        ? "#5387a2"
        : n === "식품영양관"
          ? "#b15d43"
          : "#e2e2d8",
    ),
    arch,
  );
  roof.position.y = y + height + 0.07;
  let trim = instances(new T.BoxGeometry(), details, arch);
  item.meshes ??= [];
  for (let mesh of [body, roof, trim]) {
    mesh.userData.foundation = y;
    mesh.userData.place = item;
    objects.push(mesh);
    item.meshes.push(mesh);
  }
}
// Elevated circulation and steps follow the grade between the two campus levels.
const civil = [],
  crossings = [];
function beam(a, b, width, depth, elev, color) {
  let [x, z] = a,
    [u, v] = b;
  civil.push([
    (x + u) / 2,
    elev,
    (z + v) / 2,
    Math.hypot(x - u, z - v),
    depth,
    width,
    -Math.atan2(v - z, u - x),
    color,
  ]);
}
function bridge(a, b, level, glass, siteA, siteB) {
  beam(a, b, 3.6, 0.8, level, "#d0c5b1");
  if (glass) {
    beam(a, b, 3.15, 2.9, level + 1.8, "#668b94");
    beam(a, b, 3.6, 0.42, level + 3.33, "#bdc5bc");
  }
  const len = Math.hypot(a[0] - b[0], a[1] - b[1]);
  for (let sign of [-1, 1]) {
    const aside = (p) => [
      p[0] + (sign * 1.63 * (a[1] - b[1])) / len,
      p[1] + (sign * 1.63 * (b[0] - a[0])) / len,
    ];
    beam(aside(a), aside(b), 0.14, 0.18, level + 1.45, "#f0ebdc");
    const N = Math.ceil(len / 2.2);
    for (let i = 0; i <= N; i++) {
      const [x, z] = aside([mix(a[0], b[0], i / N), mix(a[1], b[1], i / N)]);
      civil.push([
        x,
        level + (glass ? 1.74 : 0.8),
        z,
        0.18,
        glass ? 3.2 : 1.45,
        0.18,
        0,
        "#e0daca",
      ]);
    }
  }
  const deck = instances(new T.BoxGeometry(), civil.splice(0), arch);
  deck.matrixAutoUpdate = false;
  const supports = [];
  for (let k of [0.28, 0.68]) {
    const x = mix(a[0], b[0], k),
      z = mix(a[1], b[1], k),
      floor = H(x, z);
    if (level - floor > 1.5) {
      const pier = make(new T.BoxGeometry(1.1, 1, 1.1), lam(0xd6d1bc), arch);
      pier.castShadow = true;
      supports.push({ pier, x, z, floor, k });
    }
  }
  // Both ends stay on the same storeys when the sites move. Shear the
  // deck along its axis and extend the piers down to the displayed slope.
  function position(k) {
    const liftA = (siteA - start) * (k - 1),
      liftB = (siteB - start) * (k - 1);
    const dx = ((b[0] - a[0]) * (liftB - liftA)) / (len * len);
    const dz = ((b[1] - a[1]) * (liftB - liftA)) / (len * len);
    deck.matrix.set(
      1,
      0,
      0,
      0,
      dx,
      1,
      dz,
      liftA - dx * a[0] - dz * a[1],
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
    );
    deck.matrixWorldNeedsUpdate = true;
    for (const { pier, x, z, floor, k: t } of supports) {
      const base = start + (floor - start) * k - 0.6;
      const head = level + mix(liftA, liftB, t);
      pier.scale.y = Math.max(0.1, head - base);
      pier.position.set(x, (head + base) / 2, z);
    }
  }
  crossings.push(position);
}
bridge([46, 21], [44, -12], 118, true, 105, 103);
bridge([48, -25], [94, -17], 108, false, 103, 89);
function stairs(x1, z1, x2, z2, width) {
  const n = Math.ceil(Math.hypot(x2 - x1, z2 - z1) / 0.38);
  for (let i = 0; i < n; i++) {
    const x = mix(x1, x2, i / n),
      z = mix(z1, z2, i / n),
      u = mix(x1, x2, (i + 1) / n),
      v = mix(z1, z2, (i + 1) / n);
    const y = Math.max(H(x, z), H(u, v));
    beam([x, z], [u, v], width, 1.25, y - 0.41, i % 2 ? "#d6ccb9" : "#f1e9d5");
  }
}
stairs(61, 27, 104, 17, 5.2);

const roadworks = instances(new T.BoxGeometry(), civil, arch);
const bank = makeBank(H);
arch.add(bank);
// Keep the endpoints, stair markers and labels inside the unobscured map area.
function walkOverview(instant) {
  const portrait = W <= 960 && Ht > W,
    compact = Ht <= 590 && !portrait;
  const az = portrait
      ? clamp(0.23 + (740 - Ht) * 0.004, 0.23, 0.93)
      : compact
        ? 1.56
        : 1.43,
    polar = portrait ? 0.5 : 0.75;
  const c = Math.cos(az),
    s = Math.sin(az),
    u = Math.cos(polar),
    v = Math.sin(polar);
  const panel = el("walkPanel").getBoundingClientRect();
  const left = portrait
    ? 46
    : compact
      ? panel.right + 27
      : Math.max(W * 0.23, 175);
  const right = W - (portrait ? 41 : compact ? 71 : Math.max(110, W * 0.12));
  const top = compact ? 104 : W <= 820 ? 176 : 128;
  const bottom = portrait
    ? Math.max(top + 85, panel.top - 22)
    : Ht - (compact ? 35 : Math.max(72, Ht * 0.17));
  const pts = [
    [181, -174, 80],
    [181, -174, 92],
    [5, 138, 105],
    [2, 30, 180],
    [2, 71, 105],
    [55, 45, 105],
    [52, -61, 103],
    [125, -94, 90],
    [128, -115, 79],
    [125, -161, 79],
  ];
  const px = pts.map(([x, z]) => x * c - z * s),
    py = pts.map(([x, z, y]) => (x * s + z * c) * u - (y - 95) * v);
  const x0 = Math.min(...px),
    x1 = Math.max(...px),
    y0 = Math.min(...py),
    y1 = Math.max(...py);
  const ratio = Math.max(
    0.4,
    Math.min(
      (right - left) / (x1 - x0),
      (bottom - top) / (y1 - y0),
      Ht / (portrait ? 420 : 302),
    ),
  );
  const a = (x0 + x1) / 2 - (left + right - W) / 2 / ratio;
  const b = ((y0 + y1) / 2 - (top + bottom - Ht) / 2 / ratio) / u;
  go(
    c * a + s * b,
    -s * a + c * b,
    95,
    az,
    polar,
    (ratio * span) / Ht,
    instant,
  );
}

const walk = buildWalk(
  arch,
  scene,
  () => {
    needs = true;
  },
  () => {
    mode(false);
    applyHeight(1);
    setPlaceCaptions();
    el("sliceTools").hidden = true;
    el("normal").setAttribute("aria-pressed", "false");
    el("profile").hidden = true;
  },
  (v, instant) => {
    tween = null;
    controls.enabled = v !== "eye";
    controls.maxZoom = v === "near" ? 38 : 8;
    if (v === "exit") {
      if (camera.zoom > 8) {
        camera.zoom = 3;
        camera.updateProjectionMatrix();
      }
      return;
    }
    replaceViewHash(walk.field ? "#walk-field" : "#walk-hosim");
    if (v === "all") walkOverview(instant);
  },
  (p, s) => {
    const small = W <= 960 && Ht > W;
    const compact = Ht <= 590 && !small;
    let zoom = Math.min(
      36,
      span / (small ? (Ht < 680 ? 119 : 100) : compact ? 63 : 60),
      (span * W) / Ht / 50,
    );
    // A fixed view for each stair keeps the risers visible from the downhill side.
    let az = s.k <= 5 ? 2.21 : mix(2.21, 0.55, clamp((p.z + 61) / 26, 0, 1));
    const target = p.clone();
    target.y -= small
      ? Math.max(
          6,
          (((el("walkPanel").offsetHeight - 95) * span) / (Ht * zoom)) * 0.55,
        )
      : 3;
    if (compact || (W <= 890 && !small)) {
      const shift = ((compact ? 130 : 83) * span) / (Ht * zoom);
      target.x -= Math.cos(az) * shift;
      target.z += Math.sin(az) * shift;
    }
    controls.target.copy(target);
    camera.position.setFromSphericalCoords(1100, 0.91, az).add(target);
    camera.zoom = zoom;
    camera.updateProjectionMatrix();
    needs = true;
  },
);
el("walk").onclick = () =>
  walk.start(compareMode ? towardsField() : walk.active && walk.field);
const path = [new V(...[D.route[0][0], 0, D.route[0][1]])],
  dist = [0];
for (let [x, z] of D.route.slice(1)) {
  let a = path.at(-1),
    b = new V(x, 0, z),
    length = a.distanceTo(b),
    num = Math.ceil(length / 2);
  for (let i = 1; i <= num; i++) {
    path.push(a.clone().lerp(b, i / num));
    dist.push(dist.at(-1) + length / num);
  }
}
path.forEach((p) => (p.y = H(p.x, p.z) + 1));
const roadPath = new T.CurvePath();
path.slice(1).forEach((b, i) => roadPath.add(new T.LineCurve3(path[i], b)));
let route = make(
  new T.TubeGeometry(roadPath, path.length, 1.6, 6),
  new T.MeshBasicMaterial({ color: 0xf15b28 }),
);
route.visible = false;
let point = make(
  new T.SphereGeometry(4),
  new T.MeshBasicMaterial({ color: 0xff692b }),
);
point.visible = false;
const start = Math.round(path[0].y - 1),
  end = Math.round(path.at(-1).y - 1),
  total = dist.at(-1);
el("start").innerText = start + " m";
el("end").innerText = end + " m";
el("rise").innerText = "↗ +" + (end - start) + " m";
el("distance").innerText = "약 " + Math.round(total) + " m";
let plot = path.map((p, i) => [
    4 + (222 * dist[i]) / total,
    49 - (40 * (p.y - 1 - start)) / (end - start),
  ]),
  line = "M" + plot.join(" L");
el("graph").innerHTML =
  '<defs><linearGradient id="grad" x2="0" y2="1"><stop stop-color="#58c89b" stop-opacity=".55"/><stop offset="1" stop-color="#58c89b" stop-opacity=".04"/></linearGradient></defs><path d="' +
  line +
  ' V55 H4Z" fill="url(#grad)"/><path d="' +
  line +
  '" stroke="#168065" stroke-width="2.2" fill="none"/>' +
  [plot[0], plot.at(-1)]
    .map(
      ([x, y]) =>
        '<circle cx="' + x + '" cy="' + y + '" r="3.4" fill="#168065"/>',
    )
    .join("") +
  '<circle id="dot" r="4" fill="#ed632f" cy="-10"/>';
let controls = new OrbitControls(camera, canvas);
controls.cursor.set(-18, 98, 24);
controls.maxTargetRadius = 505;
controls.enableDamping = true;
controls.dampingFactor = 0.14;
controls.minPolarAngle = 0.001;
controls.maxPolarAngle = 1.42;
controls.screenSpacePanning = false;
controls.minZoom = 0.6;
controls.maxZoom = 8;
let W,
  Ht,
  span,
  tween,
  alt = false,
  compareMode = false,
  pairIndex = 0,
  names = true,
  selected = null,
  needs = true,
  viewRoute = false;
function layout() {
  // A canvas still sized for landscape must not dictate the next viewport.
  W = document.documentElement.clientWidth;
  Ht = document.body.clientHeight || innerHeight;
  r.setSize(W, Ht, false);
  span = Math.max((988 * Ht) / W, 699);
  if (W < 700 && Ht > W) span = Math.max((625 * Ht) / W, 1230);
  Object.assign(camera, {
    left: (-span * W) / Ht / 2,
    right: (span * W) / Ht / 2,
    top: span / 2,
    bottom: -span / 2,
  });
  camera.updateProjectionMatrix();
  needs = true;
}
function go(x, z, y, az, polar, zoom, instant = false) {
  let from = controls.getAzimuthalAngle(),
    delta = az - from;
  tween = {
    time: performance.now(),
    speed:
      instant || matchMedia("(prefers-reduced-motion: reduce)").matches
        ? 0
        : 590,
    a: from,
    b: from + Math.atan2(Math.sin(delta), Math.cos(delta)),
    p: controls.getPolarAngle(),
    q: polar,
    from: controls.target.clone(),
    to: new V(x, y, z),
    s: camera.zoom,
    t: zoom,
  };
  needs = true;
}
function home(instant = false) {
  viewRoute = false;
  route.visible = false;
  el("showRoute").setAttribute("aria-pressed", false);
  clear();
  let mobile = W < 700 && Ht > W;
  go(
    -18,
    24,
    displayGround(104),
    mobile ? 0.15 : 1.365,
    mobile ? 0.62 : 1.025,
    mobile ? 1.05 : 1.085,
    instant,
  );
}

window.onresize = () => {
  let portrait = W < 700 && Ht > W;
  layout();
  if (walk.active) walk.resize();
  else if (compareMode) focusPair(true, false);
  else if (!alt && campusScale === 2 && !selected) terraceView(true);
  else if (portrait !== (W < 700 && Ht > W)) home();
};
controls.addEventListener("change", () => (needs = true));
controls.addEventListener("start", () => {
  tween = null;
  if (walk.active) walk.pause();
  hideSearch();
});
function refresh() {
  if (walk.eye) {
    walk.draw(r, W, Ht);
    return;
  }
  camera.updateMatrixWorld();
  walk.scale((Ht * camera.zoom) / span, camera, W, Ht);
  el("compass").style.transform =
    "rotate(" + controls.getAzimuthalAngle() + "rad)";
  if (section.active) {
    section.draw(r, camera, W, Ht, names);
    return;
  }
  const boxes = [];
  for (let { tag, sphere } of markers)
    if (sphere.visible) {
      const v = sphere.position.clone().project(camera),
        x = ((v.x + 1) * W) / 2,
        t = ((1 - v.y) * Ht) / 2 - 9;
      tag.style.left = x + "px";
      tag.style.top = t + "px";
      sphere.scale.setScalar((5 * span) / (Ht * camera.zoom));
      boxes.push([x, t, 50]);
    }
  const priority = [
    "호심관",
    "정문",
    "종합운동장",
    "행정관",
    "호심기념도서관",
    "극기관",
    "매원관",
    "학생회관",
    "전산관",
    "탐진관",
    "성실관",
    "사임당관",
    "진월관",
    "예술관",
    "식품영양관",
    "정문주차장",
    "호심미술관",
    "분수대",
    "후문",
    "인성관",
    "백인관",
  ];
  const featured = compareMode ? pairs[pairIndex] : [];
  let rank = (p) =>
    p === selected ? -1 : featured.includes(p) ? -2 : priority.indexOf(p.n);
  for (let p of [...places].sort((a, b) => rank(a) - rank(b))) {
    let { n, x, z, h, a } = p,
      v = new V(x, displayGround(H(x, z)) + (alt ? 0 : h), z).project(camera);
    let l = ((v.x + 1) * W) / 2,
      t = ((1 - v.y) * Ht) / 2 - 15,
      w =
        (p.a.childElementCount ? (W <= 820 ? 18 : 23) : 0) +
        (n.length * (W <= 820 ? 11 : 13)) / 2 +
        12;
    let hide =
      (walk.active &&
        (walk.view !== "all" ||
          !["정문", "호심관", "종합운동장"].includes(n))) ||
      (compareMode &&
        !["호심관", "인성관", "전산관", "종합운동장", "정문"].includes(n)) ||
      (camera.zoom < 1.2 && rank(p) >= (W < 700 ? 7 : 10)) ||
      (alt && samples.length === 2) ||
      (!names && p !== selected) ||
      l < w ||
      l > W - w ||
      t < (walk.active && Ht <= 590 && W > Ht ? 78 : W <= 820 ? 148 : 105) ||
      t > Ht - 38 ||
      boxes.some(
        ([u, b, k]) =>
          Math.abs(t - b) < (walk.active && W <= 820 ? 30 : 42) &&
          Math.abs(l - u) < w + k + 5,
      );
    a.hidden = hide;
    if (hide) continue;
    a.style.left = l + "px";
    a.style.top = t + "px";
    a.classList.toggle(
      "active",
      compareMode
        ? featured.includes(p)
        : walk.active
          ? n === (walk.field ? "종합운동장" : "호심관")
          : p === selected ||
            (!selected &&
              (n === "호심관" || (displayFactor === 2 && n === "종합운동장"))),
    );
    boxes.push([l, t, w]);
  }
  let ratio = (Ht * camera.zoom) / span,
    meters = [200, 100, 50, 20, 10, 5].find((m) => m * ratio < 126) || 5;
  el("scale").style.width = meters * ratio + "px";
  el("scale").innerHTML = "<span>" + meters + " m</span>";
  r.render(scene, camera);
}
function tick(time) {
  requestAnimationFrame(tick);
  walk.tick(time);
  if (tween) {
    let { a, b, p, q, time: start, speed, from, to, s, t } = tween,
      u = speed ? clamp((time - start) / speed, 0, 1) : 1,
      k = u * u * (3 - 2 * u);
    controls.target.lerpVectors(from, to, k);
    camera.position
      .setFromSphericalCoords(1100, mix(p, q, k), mix(a, b, k))
      .add(controls.target);
    camera.zoom = mix(s, t, k);
    camera.updateProjectionMatrix();
    if (u >= 1) tween = null;
    needs = true;
  }
  controls.update();
  if (needs) {
    refresh();
    needs = false;
  }
}
requestAnimationFrame(tick);
function clear() {
  resetMeasurement();
  document.body.classList.remove("chosen");
  selected = null;
  point.visible = false;
  el("detail").hidden = true;
  needs = true;
  for (let p of places)
    for (let m of p.meshes || []) m.material.emissive.setHex(0);
}
function select(p) {
  if (compareMode || walk.active) mode(false);
  hideSearch();
  clear();
  viewRoute = false;
  route.visible = false;
  el("showRoute").setAttribute("aria-pressed", false);
  document.body.classList.add("chosen");
  selected = p;
  let { n, x, z, h } = p;
  for (let m of p.meshes || []) m.material.emissive.setHex(0x073c32);
  detail(n, x, z);
  go(
    x,
    z,
    displayGround(H(x, z)) + (alt ? 0 : h * 0.35),
    controls.getAzimuthalAngle(),
    alt ? 0.37 : 0.99,
    W < 700 ? 2.9 : 2.55,
  );
}
function detail(n, x, z) {
  let y = Math.round(H(x, z)),
    lat = (35.106 - z / 110940).toFixed(6),
    lon = (126.895 + x / 91170).toFixed(6);
  let b = el("detail");
  b.hidden = false;
  b.innerHTML =
    '<button class="close" title="닫기">' +
    icon("close") +
    "</button><b>" +
    n +
    "</b>" +
    ([
      "진월관",
      "예술관",
      "식품영양관",
      "호심미술관",
      "분수대",
      "백인관",
      "후문",
    ].includes(n)
      ? "배치도 기반 추정 위치<br>"
      : "") +
    "추정 표고 약 " +
    y +
    " m　·　정문 대비 " +
    (y > start ? "+" : "") +
    (y - start) +
    ' m<br><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' +
    lat +
    "," +
    lon +
    '">Google 지도에서 위치 보기 ↗</a>';
  b.querySelector("button").onclick = clear;
}
function mode(value, compare = false) {
  if (walk.active) {
    walk.stop();
    if (!compare && location.hash.startsWith("#walk-")) replaceViewHash("");
  }

  for (const m of cuts) m.visible = false;
  compareMode = compare;
  el("comparison").hidden = !compare;
  if (!compare) {
    section.clear();
    document.body.classList.remove("sliced", "developed");
    developed = null;
    controls.maxZoom = 8;
    if (camera.zoom > 8) {
      camera.zoom = 3;
      camera.updateProjectionMatrix();
    }
  }
  el("sliceTools").hidden = value;
  el("sliceSwitch").hidden = !compare;
  el("scaleSwitch").hidden = false;
  applyHeight(value || compare ? 1 : campusScale);
  if (!compare) scaleButtons(campusScale);
  if (!compare && value && location.hash === "#terrace") replaceViewHash("");
  if (!compare && compareHashes.includes(location.hash))
    replaceViewHash(!value && campusScale === 2 ? "#terrace" : "");

  el("relief").setAttribute("aria-pressed", compare);
  setPlaceCaptions(value, compare);
  updateMode(value, compare);
}
function setPlaceCaptions(value = false, compare = false) {
  const relief = !value && !compare && displayFactor === 2;
  for (const p of places) {
    p.a.replaceChildren(p.n);
    if (
      relief &&
      ["정문", "호심관", "종합운동장", "전산관", "인성관"].includes(p.n)
    ) {
      const span = document.createElement("span");
      span.innerText =
        p.n === "정문"
          ? "기준"
          : "+" + (Math.round(H(p.x, p.z)) - start) + " m";
      p.a.appendChild(span);
    }
    if (
      compare &&
      ["호심관", "인성관", "전산관", "종합운동장", "정문"].includes(p.n)
    ) {
      const span = document.createElement("span");
      span.innerText = Math.round(H(p.x, p.z)) + " m";
      p.a.append(span);
    }
  }
}
function updateMode(value, compare) {
  alt = value;
  clear();
  viewRoute = false;
  route.visible = false;
  el("showRoute").setAttribute("aria-pressed", false);
  trees.visible = arch.visible = !alt;
  contours.visible = alt;
  land.material.map = alt ? (heat ??= paint(true)) : baseMap;
  land.material.vertexColors = !alt;
  land.material.needsUpdate = true;
  el("legend").hidden = !alt;
  el("profile").hidden = alt || compare;
  el("normal").setAttribute("aria-pressed", !alt && !compare);
  el("alt").setAttribute("aria-pressed", alt);
  r.shadowMap.needsUpdate = true;
  needs = true;
}
const pairs = [
  ["인성관", "호심관"],
  ["전산관", "종합운동장"],
  ["정문", "종합운동장"],
  ["정문", "호심관"],
  ["정문", "종합운동장"],
  ["정문", "호심관"],
].map((pair) => pair.map((n) => places.find((p) => p.n === n)));
const compareHashes = [
  "#relief",
  "#field",
  "#hill",
  "#hosim",
  "#climb-field",
  "#climb-hosim",
];
const section = makeSection(H, baseMap);
let magnification = 2;
const cuts = pairs.slice(0, 4).map(([a, b]) => {
  const vertices = Array.from({ length: 220 }, (_, i) => {
    const t = i / 219,
      x = mix(a.x, b.x, t),
      z = mix(a.z, b.z, t);
    return new V(x, H(x, z) + 0.68, z);
  });
  const path = new T.CatmullRomCurve3(vertices);
  const group = new T.Group();
  const ribbon = make(
    new T.TubeGeometry(path, 220, 0.98, 6),
    new T.MeshBasicMaterial({ color: 0xe85916 }),
    group,
  );
  const hidden = new T.Line(
    new T.BufferGeometry().setFromPoints(vertices),
    new T.LineDashedMaterial({
      dashSize: 1.6,
      gapSize: 1.6,
      transparent: true,
      opacity: 0.86,
      color: 0xffdd92,
      depthTest: false,
      depthWrite: false,
    }),
  );
  hidden.computeLineDistances();
  hidden.renderOrder = 5;
  group.add(hidden);
  group.visible = false;
  scene.add(group);
  return group;
});
// Scale only the land relief about the gate elevation. Building envelopes and
// tree crowns move as rigid objects, so a change of scale does not add floors.
let campusScale = 1,
  displayFactor = 1;
const displayGround = (h) => start + (h - start) * displayFactor;
for (const align of crossings) align(1);
const movable = [];
for (const item of places) {
  for (const obj of item.meshes || []) {
    const site = obj.userData.foundation ?? H(item.x, item.z);
    movable.push({ obj, site, y: obj.position.y });
  }
}
for (const obj of arch.children) {
  if (obj.userData.foundation !== undefined && !obj.userData.place?.meshes)
    movable.push({ obj, site: obj.userData.foundation, y: obj.position.y });
}
const plantSets = trees.children.map((mesh) => {
  const fixed = mesh.instanceMatrix.array.slice();
  const site = Array.from({ length: mesh.count }, (_, i) =>
    H(fixed[i * 16 + 12], fixed[i * 16 + 14]),
  );
  return { mesh, fixed, site };
});
function applyHeight(k) {
  if (displayFactor === k) return;
  displayFactor = k;
  for (const mesh of [land, cliff, bank, roadworks, route, ...cuts]) {
    mesh.scale.y = k;
    mesh.position.y = start * (1 - k);
  }
  shadow.position.y = displayGround(49);
  for (const { obj, site, y } of movable)
    obj.position.y = y + (site - start) * (k - 1);
  for (const { mesh, fixed, site } of plantSets) {
    const a = mesh.instanceMatrix.array;
    for (let i = 0; i < mesh.count; i++) {
      const j = i * 16 + 13;
      a[j] = fixed[j] + (site[i] - start) * (k - 1);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.computeBoundingSphere();
  }
  for (const align of crossings) align(k);
  walk.setRelief(k, start);
  r.shadowMap.needsUpdate = true;
  needs = true;
}
function scaleButtons(v) {
  el("naturalScale").setAttribute("aria-pressed", v === 1);
  el("boostScale").setAttribute("aria-pressed", v === 2);
}
function chooseScale(k) {
  if (compareMode) {
    magnification = k;
    focusPair(true, true, true);
  } else if (!alt && !walk.active) {
    campusScale = k;
    scaleButtons(k);
    applyHeight(k);
    setPlaceCaptions();
    replaceViewHash(k === 2 ? "#terrace" : "");
    if (selected) select(selected);
    else if (viewRoute)
      go(
        85,
        -112,
        displayGround(93),
        W < 700 ? 0.15 : 1.18,
        0.63,
        W < 700 ? 1.6 : 1.95,
      );
    else terraceView();
  }
}
function terraceView(instant = false) {
  const small = W <= 820 && Ht > W;
  const zoom = small
    ? Math.min(span / 741, (span * W) / Ht / 370)
    : Math.min(span / 405, (span * W) / Ht / 610);
  go(
    small ? 81 : 61,
    small ? -14 : -2,
    displayGround(91),
    small ? 0.11 : 1.44,
    small ? 0.92 : 1.06,
    zoom,
    instant,
  );
}

let sliced = true,
  developed = null,
  probeValue = 0;
const graph = el("cut");
const towardsField = () => [1, 2, 4].includes(pairIndex);
function profileHeight(t) {
  const [a, b] = pairs[pairIndex];
  if (developed) return developed.elevation(developed.length * t);
  return H(mix(a.x, b.x, t), mix(a.z, b.z, t));
}
function focusPair(instant = false, rebuild = true, keepCamera = false) {
  cuts.forEach((m, i) => (m.visible = !sliced && i === pairIndex));
  const [a, b] = pairs[pairIndex];
  const low = Math.round(H(a.x, a.z)),
    high = Math.round(H(b.x, b.z));
  const main = pairIndex >= 2,
    field = towardsField();
  developed = pairIndex >= 4 ? walk.profile(field) : null;
  if (developed) sliced = true;
  const distance = developed?.length ?? Math.hypot(b.x - a.x, b.z - a.z);
  el("sliceOff").textContent = developed ? "도보 지도 ↗" : "지도";
  el("cut").setAttribute(
    "aria-label",
    developed
      ? "보행 경로를 거리 순서대로 펼친 단면"
      : "두 지점을 잇는 직선의 지형 단면",
  );
  graph.setAttribute("role", sliced ? "slider" : "img");
  graph.setAttribute("tabindex", sliced ? "0" : "-1");
  if (sliced) {
    graph.setAttribute("aria-valuemin", 0);
    graph.setAttribute("aria-valuemax", Math.round(distance));
    graph.setAttribute("aria-valuenow", 0);
    graph.setAttribute("aria-valuetext", a.n + " · 표고 약 " + low + " m");
  } else {
    for (const attr of [
      "aria-valuemin",
      "aria-valuemax",
      "aria-valuenow",
      "aria-valuetext",
    ])
      graph.removeAttribute(attr);
  }
  probeValue = 0;
  el("walkCut").setAttribute("aria-pressed", !!developed);
  document.body.classList.toggle("developed", !!developed);
  el("pairA").setAttribute("aria-pressed", !field);
  el("pairB").setAttribute("aria-pressed", field);
  el("pairA").textContent = main ? "정문 → 호심관" : "인성관 → 호심관";
  el("pairB").textContent = main ? "정문 → 운동장" : "전산관 → 운동장";
  el("fromGate").setAttribute("aria-pressed", main && !developed);
  el("adjacent").setAttribute("aria-pressed", !main);
  scaleButtons(magnification);
  el("sliceOn").setAttribute("aria-pressed", sliced);
  el("sliceOff").setAttribute("aria-pressed", !sliced);
  el("scaleSwitch").hidden = false;
  el("heights").innerHTML =
    "<b>" +
    b.n +
    " " +
    high +
    " m</b><strong>약 +" +
    (high - low) +
    " m</strong><b>" +
    a.n +
    " " +
    low +
    " m</b>";
  el("length").textContent =
    (developed ? "누적 수평 거리 약 " : "수평 거리 약 ") +
    Math.round(distance) +
    " m";
  const profile = Array.from({ length: 221 }, (_, i) => {
    const k = i / 220;
    return [374 - 368 * k, 58 - ((profileHeight(k) - low) * 45) / (high - low)];
  });
  const line = "M" + profile.reverse().join(" L");
  el("cut").innerHTML =
    '<path d="M6 13H374M6 35H374M6 58H374" stroke="#bddad1" stroke-dasharray="3 4"/><path d="' +
    line +
    'V68H6Z" fill="#badfd1" opacity=".82"/><path d="' +
    line +
    '" fill="none" stroke="#117662" stroke-linejoin="round" stroke-width="2.6"/>' +
    [profile[0], profile.at(-1)]
      .map(
        ([x, y]) =>
          '<circle cx="' + x + '" cy="' + y + '" r="4" fill="#116659"/>',
      )
      .join("") +
    '<circle id="slicePoint" r="4.5" fill="#e25b13" stroke="white" stroke-width="1.4" cy="-9"/>';
  if (developed) {
    for (const stair of developed.stairs) {
      const coords = developed.parts.filter(
        (p) => p.from >= stair.from - 0.001 && p.to <= stair.to + 0.001,
      );
      const line = coords
        .flatMap((p) => [
          [p.from, p.y],
          [p.to, p.end],
        ])
        .map(([x, y]) => [
          374 - (368 * x) / distance,
          58 - ((y - low) * 45) / (high - low),
        ]);
      el("cut").insertAdjacentHTML(
        "afterbegin",
        '<path d="M' +
          line.join(" L") +
          " V68 H" +
          line[0][0] +
          'Z" fill="#f6cb9b"/>',
      );
      el("slicePoint").insertAdjacentHTML(
        "beforebegin",
        '<path d="M' +
          line.join(" L") +
          '" stroke="#d9560e" stroke-width="3.8" fill="none"/>',
      );
    }
  }
  document.body.classList.toggle("sliced", sliced);
  controls.maxZoom = sliced ? 13 : 8;
  el("sliceAlt").textContent = developed
    ? "보행로 단면 · 추정값"
    : sliced
      ? "직선 단면 · 추정 표고"
      : "직선 위치 · 추정 표고";
  applyHeight(sliced ? 1 : magnification);
  if (sliced) {
    if (rebuild || !section.active)
      section.make(a, b, pairIndex, magnification, developed, (from) =>
        walk.start(field, "near", from),
      );
    section.probe(null);
    if (!keepCamera) section.frame(W, Ht, span, go, true);
  } else {
    section.clear();
    const mobile = W < 700 && Ht > W;
    if (main) terraceView(instant);
    else
      go(
        60,
        pairIndex ? 105 : 38,
        displayGround(pairIndex ? 81 : 88),
        mobile ? 0.21 : 0.93,
        mobile ? 0.84 : 1.08,
        mobile ? 2.52 : Math.min(3.1, span / 310, (W * span) / Ht / 457),
        instant,
      );
  }
  r.shadowMap.needsUpdate = true;
  needs = true;
}
function replaceViewHash(h) {
  if (location.protocol === "https:" || location.protocol === "http:")
    history.replaceState(null, "", location.pathname + location.search + h);
}
function comparison(i = 2, instant = false) {
  replaceViewHash(compareHashes[i]);
  pairIndex = i;
  mode(false, true);
  names = true;
  el("names").setAttribute("aria-pressed", true);
  focusPair(instant);
}
function enterHill() {
  sliced = true;
  comparison(walk.active ? (walk.field ? 4 : 5) : 2);
}
el("relief").onclick = enterHill;
el("seeHill").onclick = enterHill;
el("pairA").onclick = () => comparison(developed ? 5 : pairIndex >= 2 ? 3 : 0);
el("pairB").onclick = () => comparison(developed ? 4 : pairIndex >= 2 ? 2 : 1);
el("fromGate").onclick = () => comparison(towardsField() ? 2 : 3);
el("adjacent").onclick = () => comparison(towardsField() ? 1 : 0);
el("walkCut").onclick = () => {
  sliced = true;
  comparison(towardsField() ? 4 : 5);
};
el("sliceOn").onclick = () => {
  sliced = true;
  focusPair(true);
};
el("sliceOff").onclick = () => {
  if (developed) return walk.start(towardsField());
  sliced = false;
  focusPair(true);
};
el("naturalScale").onclick = () => chooseScale(1);
el("boostScale").onclick = () => chooseScale(2);
function probe(t) {
  if (!section.active) return;
  const dot = el("slicePoint");
  if (t == null) {
    dot.setAttribute("cy", -10);
  } else {
    t = clamp(t, 0, 1);
    probeValue = t;
    const [a, b] = pairs[pairIndex];
    const low = Math.round(H(a.x, a.z)),
      high = Math.round(H(b.x, b.z));
    const height = profileHeight(t);
    dot.setAttribute("cx", 374 - 368 * t);
    dot.setAttribute("cy", 58 - ((height - low) * 45) / (high - low));
    const distance = developed?.length ?? Math.hypot(b.x - a.x, b.z - a.z);
    const metres = Math.round(t * distance);
    graph.setAttribute("aria-valuenow", metres);
    graph.setAttribute(
      "aria-valuetext",
      a.n + "에서 " + metres + " m · 표고 약 " + Math.round(height) + " m",
    );
  }
  section.probe(t);
  needs = true;
}
function probeAt(e) {
  if (!section.active) return;
  const bounds = graph.getBoundingClientRect();
  probe(1 - (((e.clientX - bounds.left) * 380) / bounds.width - 6) / 368);
}
graph.onpointermove = probeAt;
graph.onpointerdown = (e) => {
  if (!section.active) return;
  graph.setPointerCapture(e.pointerId);
  probeAt(e);
};
graph.onpointerleave = (e) => {
  if (e.pointerType === "mouse") probe(null);
};
graph.onpointercancel = graph.onblur = () => probe(null);
graph.onfocus = () => probe(probeValue);
graph.onkeydown = (e) => {
  const step =
    (e.shiftKey ? 10 : 1) / Number(graph.getAttribute("aria-valuemax"));
  const delta = {
    ArrowLeft: step,
    ArrowUp: step,
    ArrowRight: -step,
    ArrowDown: -step,
    Home: -1,
    End: 1,
  }[e.key];
  if (delta === undefined || !section.active) return;
  e.preventDefault();
  probe(probeValue + delta);
};
document.addEventListener("pointerdown", (e) => {
  if (!graph.contains(e.target) && !el("sliceProbe").hidden) probe(null);
});
el("normal").onclick = () => {
  if (campusScale === 2) replaceViewHash("#terrace");
  const reset = compareMode || walk.active;
  mode(false);
  if (reset) campusScale === 2 ? terraceView() : home();
};
el("alt").onclick = () => {
  const reset = compareMode || walk.active;
  mode(true);
  if (reset) home();
};
el("home").onclick = () => {
  campusScale = 1;
  mode(false);
  replaceViewHash("");
  names = true;
  el("names").setAttribute("aria-pressed", true);
  home();
};
el("names").onclick = (e) => {
  names = !names;
  e.currentTarget.setAttribute("aria-pressed", names);
  needs = true;
};
function relative(
  az = controls.getAzimuthalAngle(),
  p = controls.getPolarAngle(),
  z = camera.zoom,
) {
  let { x, y, z: b } = controls.target;
  go(x, b, y, az, p, z);
}
el("north").onclick = () =>
  relative(
    0,
    undefined,
    camera.zoom <= 1.1 ? Math.min(1, span / 910) : camera.zoom,
  );
el("top").onclick = () =>
  relative(undefined, controls.getPolarAngle() < 0.1 ? 0.83 : 0.001);
function zoom(k) {
  relative(
    undefined,
    undefined,
    clamp((tween?.t || camera.zoom) * k, 0.6, controls.maxZoom),
  );
}
el("plus").onclick = () => zoom(1.33);
el("minus").onclick = () => zoom(1 / 1.33);
el("info").onclick = () => $("dialog").showModal();
$("dialog .close").onclick = () => $("dialog").close();
el("showRoute").onclick = () => {
  viewRoute = !viewRoute;
  route.visible = viewRoute;
  el("showRoute").setAttribute("aria-pressed", viewRoute);
  if (viewRoute) {
    clear();
    go(
      85,
      -112,
      displayGround(93),
      W < 700 ? 0.15 : 1.18,
      0.63,
      W < 700 ? 1.6 : 1.95,
    );
  } else home();
};
el("graph").onclick = () => el("showRoute").click();
el("graph").onpointermove = (e) => {
  let rect = e.currentTarget.getBoundingClientRect(),
    i = Math.round(
      clamp((((e.clientX - rect.left) / rect.width) * 230 - 4) / 222, 0, 1) *
        (path.length - 1),
    );
  point.position.copy(path[i]);
  point.position.y = displayGround(path[i].y);
  point.visible = true;
  route.visible = true;
  needs = true;
  el("dot").setAttribute("cx", plot[i][0]);
  el("dot").setAttribute("cy", plot[i][1]);
  el("distance").innerText =
    Math.round(dist[i]) + " m 지점 · " + Math.round(path[i].y - 1) + " m";
};
el("graph").onpointerleave = () => {
  point.visible = false;
  route.visible = viewRoute;
  needs = true;
  el("dot").setAttribute("cy", -10);
  el("distance").innerText = "약 " + Math.round(total) + " m";
};
let input = el("query"),
  results = el("results");
function search() {
  results.hidden = false;
  results.replaceChildren();
  for (let p of places
    .filter((p) =>
      (
        p.n +
        ({
          진월관: "체육관",
          예술관: "태권도장",
          분수대: "5·18 항쟁탑 518",
          정문주차장: "풋살",
          행정관: "대학본부",
          인성관: "산학협력단",
        }[p.n] || "")
      ).includes(input.value.trim()),
    )
    .sort((a, b) => a.n.localeCompare(b.n, "ko"))) {
    let btn = document.createElement("button");
    btn.innerHTML = p.n + "<span>약 " + Math.round(H(p.x, p.z)) + " m</span>";
    btn.onclick = () => select(p);
    results.append(btn);
  }
  if (!results.childElementCount)
    results.innerHTML = "<p>　일치하는 장소가 없습니다.</p>";
}
function hideSearch() {
  results.hidden = true;
  input.blur();
  input.value = "";
}
input.oninput = input.onfocus = search;
input.onkeydown = (e) => {
  if (e.key === "Enter" && !e.isComposing)
    results.querySelector("button")?.click();
};
document.addEventListener("pointerdown", (e) => {
  if (!e.target.closest(".search")) hideSearch();
});
document.onkeydown = (e) => {
  if ($("dialog").open) return;
  if (e.key === "Escape" && (walk.active || compareMode)) {
    hideSearch();
    el("home").click();
    return;
  }
  if (e.key === "Escape") {
    hideSearch();
    clear();
  }
  if (e.key === "/" && e.target !== input) {
    e.preventDefault();
    input.focus();
  }
};
const markers = ["#07514b", "#e5471a"].map((color, i) => {
  let sphere = make(
    new T.SphereGeometry(1),
    new T.MeshBasicMaterial({ color }),
  );
  let tag = document.createElement("span");
  tag.className = "marker";
  tag.style.background = color;
  el("labels").append(tag);
  return { sphere, tag };
});
let samples = [],
  trace = null;
function resetMeasurement() {
  samples = [];
  for (let { sphere, tag } of markers) {
    tag.hidden = true;
    sphere.visible = false;
  }
  if (trace) {
    scene.remove(trace);
    trace.geometry.dispose();
    trace.material.dispose();
    trace = null;
  }
}
resetMeasurement();
function measure(x, z) {
  if (samples.length === 2 || selected) clear();
  if (samples.length && Math.hypot(samples[0].x - x, samples[0].z - z) < 1)
    return;
  selected = null;
  let y = H(x, z);
  let { sphere, tag } = markers[samples.length],
    letter = samples.length ? "B" : "A";
  samples.push({ x, z, y });
  sphere.position.set(x, y + 1, z);
  sphere.visible = true;
  tag.hidden = false;
  tag.textContent = letter + " · " + Math.round(y) + " m";
  let [a, b] = samples,
    card = el("detail");
  card.hidden = false;
  if (b) {
    const diff = Math.round(b.y) - Math.round(a.y),
      len = Math.hypot(b.x - a.x, b.z - a.z);
    let pts = Array.from({ length: 201 }, (_, i) => {
      let u = mix(a.x, b.x, i / 200),
        v = mix(a.z, b.z, i / 200);
      return new V(u, H(u, v) + 1, v);
    });
    trace = make(
      new T.TubeGeometry(new T.CatmullRomCurve3(pts), 200, 0.95, 5),
      new T.MeshBasicMaterial({ color: 0x243e48 }),
    );
    const elevations = pts.map((p) => p.y - 1),
      lo = Math.min(...elevations),
      hi = Math.max(...elevations);
    const curve = elevations
      .map((v, i) => [3 + i * 1.1, 42 - (36 * (v - lo)) / Math.max(1, hi - lo)])
      .join(" L");
    const section =
      '<svg aria-label="두 지점 사이의 추정 표고 단면" viewBox="0 0 226 48"><path d="M' +
      curve +
      ' V47 H3Z" fill="#dcefe7"/><path d="M' +
      curve +
      '" fill="none" stroke="#116659" stroke-width="2"/></svg>';
    card.innerHTML =
      '<button class="close" title="닫기">' +
      icon("close") +
      "</button><b>고도 차 " +
      (diff > 0 ? "+" : "") +
      diff +
      " m</b>A " +
      Math.round(a.y) +
      " m　→　B " +
      Math.round(b.y) +
      " m<br>수평 거리 약 " +
      Math.round(len) +
      " m" +
      section;
  } else {
    card.innerHTML =
      '<button class="close" title="닫기">' +
      icon("close") +
      "</button><b>A 지점 · 약 " +
      Math.round(y) +
      " m</b>비교할 두 번째 지점을 선택하세요.";
  }
  card.querySelector("button").onclick = clear;
  needs = true;
}
layout();
// Read the requested view before initializing the default campus. Leaving
// comparison mode deliberately removes its URL fragment in HTTP(S) pages.
home(true);
if (location.hash === "#walk-field" || location.hash === "#walk-hosim")
  walk.start(location.hash === "#walk-field", "all", 0, true);
else if (compareHashes.includes(location.hash))
  comparison(compareHashes.indexOf(location.hash), true);
else if (location.hash === "#terrace") {
  campusScale = 2;
  mode(false);
  terraceView(true);
} else mode(false);
window.onhashchange = () => {
  if (location.hash === "#walk-field" || location.hash === "#walk-hosim")
    walk.start(location.hash === "#walk-field");
  else if (compareHashes.includes(location.hash)) {
    sliced = true;
    comparison(compareHashes.indexOf(location.hash));
  } else if (location.hash === "#terrace") {
    campusScale = 2;
    mode(false);
    terraceView();
  } else el("home").click();
};
let down,
  ids = new Set(),
  ray = new T.Raycaster();
canvas.addEventListener("pointerdown", (e) => {
  ids.add(e.pointerId);
  down = ids.size === 1 ? [e.clientX, e.clientY] : null;
});
canvas.addEventListener("pointercancel", (e) => {
  ids.delete(e.pointerId);
  down = null;
});
canvas.addEventListener("pointerup", (e) => {
  ids.delete(e.pointerId);
  if (walk.active || section.active) return;
  if (
    !down ||
    e.button !== 0 ||
    Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5
  )
    return;
  ray.setFromCamera(
    new T.Vector2((e.clientX / W) * 2 - 1, 1 - (e.clientY / Ht) * 2),
    camera,
  );
  let hit = ray.intersectObjects(alt ? [land] : [land, ...objects], false)[0];
  if (alt && hit) {
    measure(hit.point.x, hit.point.z);
    return;
  }
  clear();
  if (!hit) return;
  if (hit.object.userData.place) return select(hit.object.userData.place);
  let { x, z } = hit.point;
  if (!alt && Math.abs(x - 5) < 36 && Math.abs(z - 138) < 60)
    return select(stadium);
});
