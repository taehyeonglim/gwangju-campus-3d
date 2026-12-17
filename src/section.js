import { walkwayMap, trailDetails } from "./climb.js";
import * as T from "three";
import data from "./map.json";

const V = T.Vector3;
const id = (s) => document.getElementById(s);
const lerp = (a, b, t) => a + (b - a) * t;
const color = (hex) => new T.Color(hex).toArray();
// Intersect each footprint with the four sides of the terrain sample. Geometry
// is closed again at the front plane so that section views work during orbit.
function clip(p, axis, bound, sign) {
  const out = [];
  for (let i = 0; i < p.length; i++) {
    const a = p[i],
      b = p[(i + 1) % p.length];
    const u = (a[axis] - bound) * sign,
      v = (b[axis] - bound) * sign;
    if (u >= 0) out.push(a);
    if ((u > 0 && v < 0) || (u < 0 && v > 0))
      out.push([lerp(a[0], b[0], u / (u - v)), lerp(a[1], b[1], u / (u - v))]);
  }
  return out;
}
function mesh(parent, geo, material) {
  const m = new T.Mesh(geo, material);
  m.castShadow = m.receiveShadow = true;
  parent.add(m);
  return m;
}
function facade() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  function fill(x, y, w, h, style) {
    ctx.fillStyle = style;
    ctx.fillRect(x, y, w, h);
  }
  fill(0, 0, 128, 128, "#b17e65");
  fill(0, 0, 8, 128, "#e7c9a2");
  fill(0, 0, 128, 7, "#edded4");
  fill(18, 23, 102, 68, "#d6b59b");
  fill(20, 25, 98, 61, "#3a5966");
  fill(20, 28, 98, 18, "#658494");
  fill(65, 25, 3, 61, "#d7d8cf");
  fill(17, 86, 105, 6, "#eee2ce");
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}
function surfaceGeo(position, indices, colors, uv) {
  const geo = new T.BufferGeometry();
  const attr = (key, values, sz) =>
    geo.setAttribute(key, new T.Float32BufferAttribute(values, sz));
  attr("position", position, 3);
  if (colors) attr("color", colors, 3);
  if (uv) attr("uv", uv, 2);
  if (indices) geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
export function makeSection(H, map) {
  const scene = new T.Scene();
  const key = new T.DirectionalLight(0xffedd6, 2.2);
  key.position.set(315, 690, 195);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, {
    left: -350,
    right: 350,
    top: 340,
    bottom: -340,
    near: 30,
    far: 1520,
  });
  key.shadow.normalBias = 0.2;
  key.shadow.bias = -0.00015;
  const ambient = new T.HemisphereLight(0xf8fcff, 0xf3e8db, 1.69);
  scene.add(ambient, key);
  const brick = facade();
  let group,
    marks = [],
    measure,
    fitPts,
    axis,
    length,
    scale,
    low,
    high,
    origin,
    level,
    along,
    cursor,
    highlight,
    strip,
    developed;
  const xyz = (s, t, y) => new V(...along(s, t, y));
  const outside = id("sliceLabels");
  const gauge = id("riseMeasure");
  const frontY = (h) => origin + (h - origin) * scale;
  function clear() {
    if (group) {
      group.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.isInstancedMesh) o.dispose();
        if (o.material) for (const m of [].concat(o.material)) m.dispose();
      });
      scene.remove(group);
    }
    if (strip) strip.dispose();
    strip = null;
    developed = false;
    group = null;
    marks = [];
    measure = null;
    cursor = null;
    outside.replaceChildren();
    gauge.hidden = true;
    id("sliceProbe").hidden = true;
  }
  function make(a, b, which, exaggeration, trail, jump) {
    clear();
    group = new T.Group();
    scene.add(group);
    const gate = which >= 2,
      field = which === 1 || which === 2 || which === 4;
    developed = !!trail;
    scale = exaggeration;
    length = trail ? trail.length : Math.hypot(b.x - a.x, b.z - a.z);
    low = Math.round(H(a.x, a.z));
    high = Math.round(H(b.x, b.z));
    origin = low;
    if (trail) {
      a = { ...a, x: length / 2, z: 18 };
      b = { ...b, x: -length / 2, z: 18 };
    }
    const dx = (b.x - a.x) / length,
      dz = (b.z - a.z) / length;
    axis = Math.atan2(dz, -dx);
    // s increases from the lower site towards the upper site.
    // t is perpendicular to the section, positive into the terrain.
    const local = (x, z) => [
      (x - a.x) * dx + (z - a.z) * dz,
      -(x - a.x) * dz + (z - a.z) * dx,
    ];
    along = (s, t, y) => [a.x + dx * s - dz * t, y, a.z + dz * s + dx * t];
    const h = trail
      ? trail.elevation
      : (s, t) => H(a.x + dx * s - dz * t, a.z + dz * s + dx * t);
    level = (s, t = 0) => frontY(h(s, t));
    const left = gate ? -25 : -34,
      right = length + (trail ? (field ? 66 : 54) : field ? 54 : 58),
      depth = trail ? 37 : gate ? 110 : which === 1 ? 76 : 65;
    const bottom = low - (gate ? 16 : 12);
    const width = right - left;
    if (trail) strip = walkwayMap(trail, left, right, depth);
    const nx = Math.ceil(width / (trail ? 0.38 : 1.55)),
      nt = trail ? 6 : Math.ceil(depth / 1.55);
    const top = [],
      uv = [],
      triangles = [],
      tint = [];
    const edge = [[], [], [], []];
    // Frame both scales in the same 2x envelope. The gate and the horizontal
    // distances stay fixed when switching between the two vertical scales.
    const fitLevel = (elevation) => low + (elevation - low) * 2;
    fitPts = [];
    for (let j = 0; j <= nt; j++) {
      for (let i = 0; i <= nx; i++) {
        const s = lerp(left, right, i / nx),
          t = (depth * j) / nt,
          y = level(s, t);
        const p = along(s, t, y);
        top.push(...p);
        const e =
          Math.hypot(h(s + 1, t) - h(s - 1, t), h(s, t + 1) - h(s, t - 1)) / 2;
        const shade = Math.min(1, Math.max(0, (e - 0.08) * 1.65));
        tint.push(1 - 0.53 * shade, 1 - 0.31 * shade, 1 - 0.4 * shade);
        if (trail) uv.push(i / nx, 1 - j / nt);
        else uv.push((p[0] + 268) / 500, 1 - (p[2] + 376) / 800);
        if (!j) edge[0].push(p);
        if (i === nx) edge[1].push(p);
        if (j === nt) edge[2].push(p);
        if (!i) edge[3].push(p);
        if (i < nx && j < nt) {
          const k = j * (nx + 1) + i;
          triangles.push(k, k + nx + 1, k + 1, k + 1, k + nx + 1, k + nx + 2);
        }
        if ((i % 12 === 0 || i === nx) && (j % 9 === 0 || j === nt))
          fitPts.push(xyz(s, t, fitLevel(h(s, t))));
      }
    }
    mesh(
      group,
      surfaceGeo(top, triangles, tint, uv),
      new T.MeshLambertMaterial({ map: strip || map, vertexColors: true }),
    );
    // The contrasting bands below the surface are a height key, not geology.
    // Their spacing corresponds to fixed 5 m intervals in unscaled elevation.
    const faces = [],
      colors = [];
    const quad = (a, b, c, d, col) => {
      faces.push(...a, ...b, ...c, ...b, ...d, ...c);
      for (let i = 0; i < 6; i++) colors.push(...col);
    };
    const band = [color(0xb5926c), color(0xcaa982)];
    const rim = color(0x63824f),
      stone = color(0xe3ceaa),
      stripe = color(0xf3dfbb);
    const endPts = [];
    edge[2].reverse();
    edge[3].reverse();
    for (const line of edge) {
      endPts.push(new V(line[0][0], bottom, line[0][2]));
      for (let i = 1; i < line.length; i++) {
        const a = line[i - 1],
          b = line[i];
        const cap = (p) => p[1] - 0.83;
        const at = (p, y) => [
          p[0],
          Math.max(bottom, Math.min(cap(p), y)),
          p[2],
        ];
        const layer = (v, w, col) =>
          quad(at(a, v), at(b, v), at(a, w), at(b, w), col);
        quad(a, b, at(a, cap(a)), at(b, cap(b)), rim);
        let start = bottom,
          j = 0;
        for (
          let y = frontY(Math.floor(low / 5) * 5);
          y < Math.max(a[1], b[1]) + scale * 5;
          y += 5 * scale
        ) {
          layer(start, y - 0.075, band[j % 2]);
          layer(y - 0.075, y + 0.075, stripe);
          start = y + 0.075;
          j++;
        }
        layer(bottom, bottom + 0.72, stone);
      }
    }
    const earth = new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
    });
    mesh(group, surfaceGeo(faces, null, colors), earth).castShadow = false;
    fitPts.push(...endPts);
    const base = new T.PlaneGeometry(width, depth).rotateX(Math.PI / 2);
    const cover = mesh(
      group,
      base,
      new T.MeshLambertMaterial({ color: 0xb49068, side: T.DoubleSide }),
    );
    cover.position.copy(xyz((left + right) / 2, depth / 2, bottom));
    cover.rotation.y = -Math.atan2(dz, dx);
    const shadow = mesh(
      group,
      new T.PlaneGeometry(1400, 1400).rotateX(-Math.PI / 2),
      new T.ShadowMaterial({ opacity: 0.13 }),
    );
    shadow.position.y = bottom - 0.12;
    shadow.castShadow = false;
    // Place the buildings at their own site elevations and keep their storey
    // height fixed even when the relief is deliberately exaggerated.
    for (const [name, points, floors, site] of data.build) {
      if (trail && name !== "호심관") continue;
      let poly = trail
        ? points.map(([x, z]) => [trail.entry + 2 - x, 47.8 - z])
        : points.map(([x, z]) => local(x, z));
      if (trail && field) poly = clip(poly, 0, trail.entry + 7, -1);
      for (const [i, m, sign] of [
        [0, left + 0.3, 1],
        [0, right - 0.3, -1],
        [1, 0.35, 1],
        [1, depth - 0.5, -1],
      ])
        poly = clip(poly, i, m, sign);
      if (poly.length < 3) continue;
      const shapePoints = poly.map(([s, t]) => {
        const [x, _, z] = along(s, t, 0);
        return new T.Vector2(x, -z);
      });
      if (Math.abs(T.ShapeUtils.area(shapePoints)) < 76) continue;
      const shape = new T.Shape(shapePoints);
      const baseY = frontY(site);
      const height = 3.65 * floors + 1;
      // A shallow foundation meets the slope without protruding below the cut.
      const bottomY = Math.max(bottom + 0.2, baseY - 1.1 * scale);
      const geometry = new T.ExtrudeGeometry(shape, {
        depth: baseY + height - bottomY,
        bevelEnabled: false,
      }).rotateX(-Math.PI / 2);
      const { position, uv: tc, normal } = geometry.attributes;
      for (let i = 0; i < position.count; i++) {
        const d =
          position.getX(i) * normal.getZ(i) - position.getZ(i) * normal.getX(i);
        tc.setXY(i, d / 3.62, (position.getY(i) + bottomY - baseY) / 3.65);
      }
      const lightRoof = name === "진월관" || name === "예술관";
      const house = mesh(group, geometry, [
        new T.MeshLambertMaterial({ color: lightRoof ? 0x769cae : 0xf3e8d3 }),
        new T.MeshLambertMaterial({
          color: name === "호심관" ? 0xffddce : 0xfaeee3,
          map: brick,
        }),
      ]);
      house.position.y = bottomY;
      for (const [s, t] of poly)
        fitPts.push(xyz(s, t, fitLevel(site) + height));
    }
    const details = [];
    const block = (s, t, y, w, d, height, c, angle = 0) => {
      details.push([xyz(s, t, y + height / 2), w, d, height, c, angle]);
    };
    if (gate) {
      for (let t of [1.25, 13, 24.7]) {
        block(0, t, level(0, t) - 1, 3, 2.6, 11.8, 0xb7785e);
        block(0, t, level(0, t) + 10.7, 3.6, 3.2, 0.9, 0xffedcf);
      }
      block(0, 13, low + 9.1, 2, 24, 1.15, 0xf4ddbe);
    }
    const grove = [];
    if (trail) trailDetails(trail, frontY, level, block, grove, xyz);
    else
      for (const [x, z, h0] of data.trees) {
        const [s, t] = local(x, z),
          radius = h0 * 0.32;
        if (
          s < left + radius ||
          s > right - radius ||
          t < Math.max(6, radius) ||
          t > depth - radius
        )
          continue;
        const e = level(s, t);
        const hue = [
          0x759850, 0x8eac57, 0x538967, 0x46785a, 0x719a52, 0x568c73,
        ][grove.length % 6];
        grove.push([xyz(s, t, e + h0 * 0.61), radius, radius, h0 * 0.43, hue]);
        block(s, t, e - 1.3, 0.46, 0.46, h0 * 0.62 + 1.3, 0x896954);
      }
    function instances(geo, batch) {
      const m = new T.InstancedMesh(
        geo,
        new T.MeshLambertMaterial(),
        batch.length,
      );
      const dummy = new T.Object3D();
      batch.forEach(([p, w, d, h, col, angle = 0], i) => {
        dummy.position.copy(p);
        dummy.rotation.set(0, -Math.atan2(dz, dx), angle, "YXZ");
        dummy.scale.set(w, h, d);
        dummy.updateMatrix();
        m.setMatrixAt(i, dummy.matrix);
        m.setColorAt(i, new T.Color(col));
      });
      group.add(m);
      m.castShadow = m.receiveShadow = true;
    }
    instances(new T.BoxGeometry(), details);
    instances(new T.DodecahedronGeometry(0.995, 0), grove);
    const ribbon = new T.CatmullRomCurve3(
      edge[0].map((v) => new V(...v).add(new V(0.25 * dz, 0.16, -0.25 * dx))),
    );
    const border = mesh(
      group,
      new T.TubeGeometry(ribbon, nx * 2, trail ? 0.265 : gate ? 0.68 : 0.37, 6),
      new T.MeshBasicMaterial({ color: trail ? 0x016b55 : 0xf16b26 }),
    );
    border.castShadow = false;
    // Project a 3D bracket up from the elevation of the lower site.
    const markS = trail
      ? length * 0.727
      : which === 2
        ? length * 0.747
        : which === 3
          ? length * 0.889
          : length * 0.64;
    const topY = frontY(high),
      lowY = frontY(low);
    const m = xyz(markS, -1.4, lowY),
      n = xyz(markS, -1.4, topY);
    measure = [m, n];
    const dashed = new T.Line(
      new T.BufferGeometry().setFromPoints([xyz(0, -1.4, lowY), m]),
      new T.LineDashedMaterial({
        color: 0xfffbde,
        dashSize: gate ? 4 : 2,
        gapSize: gate ? 2 : 1,
        depthTest: false,
        depthWrite: false,
      }),
    );
    dashed.computeLineDistances();
    dashed.renderOrder = 3;
    group.add(dashed);
    const signal = new T.Group();
    group.add(signal);
    cursor = signal;
    cursor.visible = false;
    const dot = mesh(
      signal,
      new T.SphereGeometry(gate ? 2.8 : 1.65, 12, 10),
      new T.MeshBasicMaterial({ color: 0x0a6457, depthTest: false }),
    );
    dot.renderOrder = 9;
    dot.castShadow = false;
    highlight = new V();
    function marker(title, h, s, t, y, kind) {
      const el = document.createElement("div");
      el.className = "siteMark " + kind;
      const lab = document.createElement("b"),
        z = document.createElement("span");
      lab.textContent = title;
      z.textContent = h + " m";
      el.append(lab, z);
      outside.appendChild(el);
      marks.push({ el, p: xyz(s, t, y) });
    }
    marker(a.n, low, 0, 0, level(0), "lower");
    marker(
      trail && field ? "운동장 입구" : b.n,
      high,
      length,
      0,
      level(length),
      "upper",
    );
    if (which === 2) {
      const [s, t] = local(2, 30);
      marker("호심관 부지", high, s, t, topY + 74, "tower");
      marker("학생회관", Math.round(h(130, 0)), 130, 0, level(130), "middle");
    }
    if (trail) {
      trail.stairs.forEach(({ label, rise, from, to }, i) => {
        const el = document.createElement("button");
        el.className = "siteMark stairKey";
        el.title = label + " 가까이 보기";
        el.setAttribute(
          "aria-label",
          el.title + " · 약 " + Number(rise.toFixed(1)) + " m 상승",
        );
        el.innerHTML =
          "<b>" +
          (i ? "②" : "①") +
          "</b><span>+" +
          Number(rise.toFixed(1)) +
          " m</span><i>↗</i>";
        el.onclick = () => jump(from + 0.1);
        outside.appendChild(el);
        const s = (from + to) * 0.5;
        marks.push({ el, p: xyz(s, 0, level(s)) });
      });
    }
    id("verticalRise").textContent = "+" + (high - low) + " m";
    gauge.hidden = false;
  }
  function frame(w, h, span, go, instant) {
    const portrait = w <= 920 && h > w,
      compact = h <= 610 && !portrait;
    const tall = portrait && h >= 745 && h / w > 1.7;
    const az =
      axis +
      (portrait
        ? tall
          ? developed
            ? 0.91
            : 0.84
          : h < 635
            ? 0.29
            : 0.56
        : 0.19);
    const polar = portrait
      ? tall
        ? 0.925
        : h < 635
          ? 1.22
          : 1.08
      : developed
        ? 1.13
        : 1.225;
    const panel = id("comparison").getBoundingClientRect();
    const toolbar = id("sliceTools").getBoundingClientRect();
    const left = compact
      ? panel.right + 19
      : portrait
        ? 25
        : Math.max(w * 0.055, 38);
    const side = document.querySelector("aside").getBoundingClientRect();
    const right =
      compact || (portrait && h <= 720)
        ? side.left - 24
        : w - (portrait ? 36 : Math.max(96, w * 0.08));
    const top = compact
      ? toolbar.bottom + 23
      : Math.max(toolbar.bottom + 22, portrait ? 144 : 118);
    const bottom = compact ? h - 34 : panel.top - (portrait ? 22 : 14);
    const midX = (left + right) / 2,
      midY = (top + bottom) / 2;
    const a = Math.cos(az),
      b = Math.sin(az),
      c = Math.cos(polar),
      d = Math.sin(polar);
    const y0 = high;
    const xs = fitPts.map((p) => a * p.x - b * p.z);
    const ys = fitPts.map((p) => (p.x * b + p.z * a) * c - (p.y - y0) * d);
    const x0 = Math.min(...xs),
      x1 = Math.max(...xs),
      v0 = Math.min(...ys),
      v1 = Math.max(...ys);
    const ratio = Math.max(
      0.35,
      Math.min((right - left) / (x1 - x0), (bottom - top) / (v1 - v0)),
    );
    const xp = (x0 + x1) / 2 - (midX - w / 2) / ratio;
    const zp = ((v0 + v1) / 2 - (midY - h / 2) / ratio) / c;
    go(
      a * xp + b * zp,
      -b * xp + a * zp,
      y0,
      az,
      polar,
      Math.min(12, (ratio * span) / h),
      instant,
    );
  }
  function probe(t) {
    const readout = id("sliceProbe");
    if (!cursor) return;
    cursor.visible = t != null;
    readout.hidden = t == null;
    if (t == null) return;
    const s = t * length,
      y = level(s);
    highlight.copy(xyz(s, -0.5, y));
    cursor.position.copy(highlight);
    readout.textContent =
      Math.round(s) +
      " m 지점 · 표고 약 " +
      Math.round((y - origin) / scale + origin) +
      " m";
  }
  function draw(r, camera, w, h, names) {
    const project = (p) => {
      const q = p.clone().project(camera);
      return [(1 + q.x) * w * 0.5, (1 - q.y) * h * 0.5];
    };
    const occupied = [];
    const put = (el, p, flag = true) => {
      const [x, y] = project(p);
      el.style.left = Math.round(x) + "px";
      el.style.top = Math.round(y) + "px";
      el.hidden = !flag || x < 2 || x > w - 2 || y < 2 || y > h - 5;
      if (!el.hidden) {
        const b = el.getBoundingClientRect();
        const offset = Math.max(0, 8 - b.left) - Math.max(0, b.right + 8 - w);
        if (offset) el.style.left = x + offset + "px";
        return offset ? el.getBoundingClientRect() : b;
      }
    };
    if (cursor.visible) {
      const box = put(id("sliceProbe"), highlight);
      if (box) occupied.push(box);
    }
    for (const { el, p } of marks) {
      el.classList.remove("tinyKey");
      let box = put(
        el,
        p,
        names && !(el.classList.contains("middle") && w < 740 && h < 732),
      );
      if (!box) continue;
      const collide = () =>
        occupied.some(
          (b) =>
            box.left < b.right + 3 &&
            box.right > b.left - 3 &&
            box.bottom > b.top - 3 &&
            box.top < b.bottom + 3,
        );
      if (collide() && el.classList.contains("stairKey")) {
        el.classList.add("tinyKey");
        box = put(el, p, names);
      }
      if (collide()) el.hidden = true;
      else occupied.push(box);
    }
    const [[x, y], [, v]] = measure.map(project);
    const height = y - v;
    gauge.hidden = height < 5 || x < -40 || x > w + 40 || v > h || y < 0;
    gauge.style.left = Math.round(x) + "px";
    gauge.style.top = Math.round(v) + "px";
    gauge.style.height = Math.max(0, height) + "px";
    gauge.classList.remove("below");
    gauge.classList.toggle("short", height < 42);
    gauge.classList.toggle("rleft", height < 52 && developed && x > 78);
    if (!gauge.hidden) {
      const tag = id("verticalRise"),
        z = tag.getBoundingClientRect();
      const crowded = occupied.some(
        (b) =>
          z.left < b.right + 4 &&
          z.right > b.left - 4 &&
          z.top < b.bottom + 4 &&
          z.bottom > b.top - 4,
      );
      if (crowded) {
        gauge.classList.remove("short", "rleft");
        gauge.classList.add("below");
      } else gauge.classList.remove("below");
    }
    if (!gauge.hidden && cursor.visible) {
      const z = id("verticalRise").getBoundingClientRect(),
        g = id("sliceProbe").getBoundingClientRect();
      if (
        z.left < g.right + 2 &&
        z.right > g.left - 2 &&
        z.top < g.bottom + 2 &&
        g.top < z.bottom + 2
      )
        gauge.hidden = true;
    }
    r.render(scene, camera);
  }
  return {
    make,
    frame,
    draw,
    clear,
    probe,
    get active() {
      return !!group;
    },
  };
}
