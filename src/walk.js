import { develop } from "./climb.js";
import * as T from "three";
import segments from "./walk.json";
const V = T.Vector3,
  clamp = T.MathUtils.clamp,
  $ = (id) => document.getElementById(id);
const toV = ([x, z, y]) => new V(x, y, z);
const Y = new V(0, 1, 0);
const stairOrange = 0xdc550b,
  laneGreen = 0x006e61;
const base = 0.24;
// Heights in walk.json are nominal ground levels. Slab thickness, handrails,
// landing dimensions and riser counts are model details, not surveyed quantities.
// The arrows are virtual wayfinding marks. Only draw them on pavement or
// landings, never halfway through an individual stair riser.
function arrowGeometry(parts, stairs) {
  const vertices = [];
  for (const part of parts) {
    if (part.kind === "계단") continue;
    const dir = part.b.clone().sub(part.a).normalize();
    const side = new V().crossVectors(dir, Y).normalize();
    const count = Math.max(1, Math.round(part.len / 5.25));
    const scale = stairs ? 0.65 : 1;
    for (let i = 0; i < count; i++) {
      const point = part.a.clone().lerp(part.b, (i + 0.5) / count);
      point.y += base + 0.072;
      for (const flip of [-1, 1]) {
        for (const [dx, dz] of [
          [0.35, 0],
          [-0.11, 0.37],
          [-0.32, 0.37],
          [-0.32, 0.37],
          [0.067, 0],
          [0.35, 0],
        ]) {
          const a = point
            .clone()
            .addScaledVector(dir, dx * scale)
            .addScaledVector(side, dz * scale * flip);
          vertices.push(a.x, a.y, a.z);
        }
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  return geo;
}

export function buildWalk(arch, scene, render, activate, frame, fit) {
  const pieces = [],
    ribbons = [];
  const slab = (start, end, width, height, color, offset = 0, above = 0) => {
    const d = end.clone().sub(start),
      len = d.length();
    if (len < 0.0001) return;
    d.normalize();
    const side = new V().crossVectors(d, Y).normalize(),
      up = new V().crossVectors(side, d);
    const p = start.clone().lerp(end, 0.5).addScaledVector(side, offset);
    p.y += base + above - height / 2;
    const m = new T.Matrix4()
      .makeBasis(d, up, side)
      .scale(new V(len + 0.003, height, width))
      .setPosition(p);
    pieces.push([m, color]);
  };
  function post(p, side, w, h = 1.04) {
    const a = p.clone().addScaledVector(side, w);
    a.y += base + h / 2 - 0.08;
    pieces.push([
      new T.Matrix4().makeScale(0.075, h + 0.18, 0.075).setPosition(a),
      0x657172,
    ]);
  }
  function rail(a, b, w) {
    const side = new V().crossVectors(b.clone().sub(a), Y).normalize();
    for (const sign of [-1, 1]) {
      const x = (w * 0.5 - 0.11) * sign;
      slab(a, b, 0.073, 0.074, 0x596970, x, 1.08);
      slab(a, b, 0.04, 0.05, 0x536969, x, 0.6);
      let n = Math.ceil(a.distanceTo(b) / 1.55);
      for (let j = 0; j <= n; j++) post(a.clone().lerp(b, j / n), side, x);
    }
  }
  const pads = [];
  function corner(p, w, color) {
    pads.push([p.clone(), w, color]);
  }
  const paths = segments.map((s, k) => {
    const points = s.p.map(toV),
      parts = [],
      line = [];
    let length = 0;
    const stairs = s.flights.length > 0;
    function append(a, b, kind, number) {
      const l = Math.hypot(a.x - b.x, a.z - b.z),
        grade = (b.y - a.y) / l;
      parts.push({ a, b, len: l, from: length, kind, grade, number });
      const n = Math.ceil(l / 0.45);
      for (let i = 0; i < n; i++) line.push(a.clone().lerp(b, i / n));
      length += l;
    }
    const w = s.width;
    if (stairs) {
      const [a, b] = points,
        dir = b.clone().sub(a);
      dir.y = 0;
      const n = s.flights.reduce((a, b) => a + b),
        landing = s.landing,
        run = (dir.length() - landing * (s.flights.length - 1)) / n,
        rise = (b.y - a.y) / n;
      dir.normalize();
      let p = a.clone();
      for (let [i, count] of s.flights.entries()) {
        let foot = p.clone();
        for (let j = 0; j < count; j++) {
          const q = p.clone().addScaledVector(dir, run);
          q.y += rise;
          let edge = p.clone();
          edge.y = q.y;
          slab(edge, q, w, 1.74, j % 2 ? 0xcfd0c8 : 0xbfc3bb);
          slab(
            edge,
            edge.clone().lerp(q, 0.18),
            w - 0.36,
            0.025,
            0xfff2d3,
            0,
            0.018,
          );
          for (let sign of [-1, 1])
            slab(edge, q, 0.18, 0.36, 0x687b7b, sign * (w / 2 - 0.09), 0.115);
          p = q;
        }
        append(foot, p, "계단", i + 1);
        rail(foot, p, w);
        if (i < s.flights.length - 1) {
          let end = p.clone().addScaledVector(dir, landing);
          slab(p, end, w, 1.78, 0xe0d8c4);
          rail(p, end, w);
          append(p, end, "계단참", i + 1);
          p = end;
        }
      }
      if (p.distanceTo(b) > 0.001) throw Error("Stair endpoints do not match");
    } else {
      for (let j = 1; j < points.length; j++) {
        const a = points[j - 1],
          b = points[j];
        append(a, b, s.cross && !(k === 0 && j === 1) ? "건널목" : "보행로");
        const len = a.distanceTo(b);
        const crossing = s.cross && !(k === 0 && j === 1);
        const paving =
          k === 10
            ? 0x579b86
            : k === 1 && j < 4
              ? 0xc27964
              : k === 0
                ? 0xd6ab91
                : 0xd0bc9f;
        if (crossing) {
          slab(a, b, w, 1.4, k === 0 ? 0x909696 : 0xecaf3b);
          const n = Math.max(2, Math.floor(len / 1.06));
          if (k !== 0)
            for (let i = 0; i < n; i++)
              slab(
                a.clone().lerp(b, (i + 0.13) / n),
                a.clone().lerp(b, (i + 0.65) / n),
                w - 0.04,
                0.04,
                0xfff9e6,
                0,
                0.022,
              );
        } else {
          slab(a, b, w, 1.45, paving);
          for (let sign of [-1, 1])
            slab(a, b, 0.17, 0.17, 0xf6ead5, sign * (w / 2 - 0.085), 0.013);
          let n = k === 10 ? 1 : Math.ceil(len / 1.6);
          for (let i = 1; i < n; i++)
            slab(
              a.clone().lerp(b, i / n),
              a.clone().lerp(b, (i + 0.016) / n),
              w - 0.32,
              0.02,
              0xb19d83,
              0,
              0.012,
            );
        }
        // Fill the outer corner of a turn with pavement. Stairs have tactile strips at both ends.

        if (j < points.length - 1 || [0, 3, 4, 5, 6, 7].includes(k))
          corner(b, w, paving);
        if (j === 1 && segments[k - 1]?.flights.length)
          slab(
            a.clone().lerp(b, 0.25 / len),
            a.clone().lerp(b, 0.8 / len),
            w - 0.1,
            0.04,
            0xe9b246,
            0,
            0.046,
          );
        if (j === points.length - 1 && segments[k + 1]?.flights.length)
          slab(
            b.clone().lerp(a, 0.25 / len),
            b.clone().lerp(a, 0.8 / len),
            w - 0.1,
            0.04,
            0xe9b246,
            0,
            0.046,
          );
      }
    }
    line.push(points.at(-1));
    const arc = new T.CatmullRomCurve3(
      line.map((p) => p.clone().addScaledVector(Y, base + 0.11)),
    );
    const group = new T.Group();
    for (let i = 0; i < 2; i++) {
      const m = new T.Mesh(
        new T.TubeGeometry(arc, Math.ceil(length * 3), i ? 1.24 : 1.84, 6),
        new T.MeshBasicMaterial({
          color: i ? (stairs ? stairOrange : laneGreen) : 0xffffff,
          depthTest: false,
          depthWrite: false,
        }),
      );
      m.renderOrder = 10 + i;
      group.add(m);
    }
    const dashed = new T.Line(
      new T.BufferGeometry().setFromPoints(
        arc.getPoints(Math.ceil(length * 3)),
      ),
      new T.LineDashedMaterial({
        color: stairs ? stairOrange : laneGreen,
        dashSize: 0.55,
        gapSize: 0.24,
      }),
    );
    dashed.computeLineDistances();
    group.add(dashed);
    const arrows = new T.Mesh(
      arrowGeometry(parts, stairs),
      new T.MeshBasicMaterial({
        color: stairs ? stairOrange : laneGreen,
        side: T.DoubleSide,
      }),
    );
    group.add(arrows);
    scene.add(group);
    group.visible = false;
    ribbons.push(group);
    return { ...s, points, parts, length, group, k, stairs };
  });
  // Entrance at the south facade, the edge of the running track and the
  // stepped seating by the lower parking lot give the two climbs context.
  function block(x, z, y, w, d, h, c, angle = 0) {
    const vec = new V(Math.cos(angle), 0, Math.sin(angle)).multiplyScalar(
      w * 0.5,
    );
    const ctr = new V(x, y + h - base, z);
    slab(ctr.clone().sub(vec), ctr.clone().add(vec), d, h, c);
    // Entrance and field details move with their site rather than stretching.
    if (z > 30 || z < -150) pieces.at(-1)[2] = z > 30 ? 105 : 79.5;
  }
  function sign(
    text,
    x,
    z,
    y,
    width,
    height,
    angle = 0,
    bg = "#15433e",
    fg = "#fffdf0",
  ) {
    const cv = document.createElement("canvas");
    cv.width = 1024;
    cv.height = 192;
    const g = cv.getContext("2d");
    g.fillStyle = bg;
    g.fillRect(0, 0, 1024, 192);
    g.fillStyle = fg;
    g.font = "bold 105px sans-serif";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillText(text, 512, 100);
    const tex = new T.CanvasTexture(cv);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 4;
    const board = new T.Mesh(
      new T.PlaneGeometry(width, height),
      new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
    );
    board.position.set(x, y, z);
    board.rotation.y = angle;
    board.userData.foundation = z > 30 ? 105 : 79.5;
    arch.add(board);
  }
  // Campus entrance display, facing the central walkway.
  block(154, -174, 79, 1.3, 15, 4.2, 0xcda98e);
  block(154, -174, 79, 1.7, 15.4, 0.72, 0xbcb3a1);
  block(154, -174, 83.15, 1.7, 15.5, 0.25, 0xe4d9c3);
  sign(
    "광 주 대 학 교",
    154.7,
    -174,
    81.55,
    11.1,
    2.24,
    Math.PI / 2,
    "#155789",
  );
  // Recessed entry on the field side of Hosim Hall.
  for (let i = 0; i < 3; i++) {
    block(2, 43.56 - i * 0.36, 105, 7.6, 0.37, 0.39 + 0.15 * i, 0xd7d3c4);
    block(2, 43.56 - i * 0.36, 105.388 + 0.15 * i, 3.25, 0.372, 0.02, 0x9b4037);
  }
  block(2, 42.04, 105, 7.6, 1.32, 0.69, 0xd7d3c4);
  block(2, 41.79, 105, 8, 0.56, 6.25, 0x233d46);
  for (let i = -3; i <= 3; i++) {
    block(
      2 + i * 1.06,
      42.135,
      105.72,
      0.982,
      0.11,
      2.5,
      i % 2 ? 0x42667b : 0x608696,
    );
    block(2 + i * 1.06, 42.205, 106.7, 0.99, 0.04, 0.064, 0xf0dfba);
    block(2 + i * 1.06 + 0.36, 42.24, 106.51, 0.036, 0.04, 0.51, 0xfdf1cc);
    block(2 + i * 1.06, 42.135, 108.35, 0.982, 0.11, 2.34, 0x517581);
  }
  sign("호 심 관", 2, 42.24, 108.83, 4.9, 0.93);
  for (const x of [-2.08, 6.08])
    block(x, 42.88, 105, 0.64, 0.74, 6.5, 0xffedcb);
  block(2, 42.68, 111.27, 10, 3.3, 0.45, 0xf5e2bc);
  sign(
    "호 심 관   Hosim Hall",
    2,
    44.35,
    111.29,
    7.8,
    1.07,
    0,
    "#eedcbf",
    "#12634c",
  );
  // Curved seating flanking the parking-lot staircase.
  const theta = Math.atan2(3.6, 20.6);
  function terrace(u, v, y, w, d, h, c, angle = 0) {
    const x = 128.6 + u * Math.cos(theta) - v * Math.sin(theta);
    const z = -114.6 + u * Math.sin(theta) + v * Math.cos(theta);
    block(x, z, y, w, d, h, c, theta + angle);
  }
  for (let j = 0; j < 17; j++) {
    const radius = 48 + (j + 0.5) * 1.2,
      level = 79.42 + (j + 1) * 0.567;
    for (const side of [-1, 1]) {
      for (let k = 0; k < 9; k++) {
        const a = side * (1.24 / radius + (k + 0.5) * 0.036);
        const u = radius * Math.sin(a),
          v = radius * Math.cos(a) - 48;
        if (u < -3 && u > -15 && v > 3.8 && v < 9.75) continue;
        terrace(
          u,
          v,
          level - 5.1,
          radius * 0.0366,
          1.255,
          5.1,
          j % 2 ? 0xaaa18f : 0xb7ab99,
          -a,
        );
        terrace(
          u,
          v - 0.525,
          level - 0.03,
          radius * 0.0367,
          0.19,
          0.063,
          0xd9cdb6,
          -a,
        );
      }
    }
  }
  // Covered platform beside the lower flights.
  terrace(-9, 6.7, 78.5, 12.3, 6.55, 5.68, 0xb6ac98);
  terrace(-9, 6.7, 84.18, 12.6, 6.82, 0.24, 0xe7e0cc);
  for (const u of [-14.2, -3.8])
    for (const v of [4.05, 9.1])
      terrace(u, v, 84.33, 0.57, 0.57, 5.3, 0xf4edd9);
  terrace(-9, 6.7, 89.45, 13.3, 7.6, 0.59, 0xfaf1dc);
  terrace(-9, 6.7, 90.03, 13.62, 7.8, 0.32, 0x719c89);
  for (const v of [2.88, 10.52])
    terrace(-9, v, 90.25, 13.62, 0.19, 0.42, 0x537b60);
  for (const u of [-15.74, -2.26])
    terrace(u, 6.7, 90.25, 0.19, 7.8, 0.42, 0x537b60);
  // Pitch-side bollards and fencing leave the approach open, as in the VR.
  for (let z of [53, 55.15, 57.3, 59.45]) {
    for (let x of [0.89, 3.11]) {
      block(x, z, 105.23, 0.092, 0.092, 0.73, 0xd24c2b);
      block(x, z, 105.27, 0.24, 0.24, 0.044, 0xdc5130);
      for (let y of [105.78, 105.86])
        block(x, z, y, 0.096, 0.096, 0.041, 0xffefd9);
    }
  }
  for (const [x1, x2] of [
    [-26, -0.45],
    [4.45, 36],
  ]) {
    const n = Math.ceil((x2 - x1) / 2.45);
    for (let j = 0; j <= n; j++)
      block(x1 + ((x2 - x1) * j) / n, 70, 104.85, 0.083, 0.083, 3.4, 0x407d64);
    for (let n = 0; n < 5; n++)
      block(
        (x1 + x2) / 2,
        70,
        105.3 + n * 0.72,
        x2 - x1,
        0.038,
        0.036,
        0x477967,
      );
  }
  for (let x of [-0.45, 4.45]) block(x, 70, 105, 0.13, 0.13, 3.3, 0x356c57);
  for (let [x, z, side] of [
    [5.7, 88.82, -1],
    [3.22, 184.81, 1],
  ]) {
    for (let post of [-3.65, 3.65]) {
      block(x + post, z, 105, 0.14, 0.14, 2.46, 0xffffff);
      block(x + post, z + side * 0.86, 105, 0.075, 1.72, 0.075, 0xffffff);
      block(x + post, z + side * 0.86, 105, 0.055, 0.055, 2.38, 0xe2e7df);
    }
    block(x, z, 107.37, 7.46, 0.14, 0.14, 0xffffff);
    for (let i = 0; i < 12; i++)
      block(
        x,
        z + side * 0.86,
        105.15 + i * 0.194,
        7.3,
        0.012,
        0.012,
        0xc4dccf,
      );
    for (let i = 0; i <= 36; i++)
      block(
        x - 3.65 + (i * 7.3) / 36,
        z + side * 0.86,
        105,
        0.012,
        0.012,
        2.34,
        0xc4dccf,
      );
  }

  const round = new T.InstancedMesh(
    new T.CylinderGeometry(0.5, 0.5, 1, 24),
    new T.MeshLambertMaterial(),
    pads.length,
  );
  pads.forEach(([p, w, c], i) => {
    p.y += base - 0.79;
    round.setMatrixAt(i, new T.Matrix4().makeScale(w, 1.52, w).setPosition(p));
    round.setColorAt(i, new T.Color(c));
  });
  round.receiveShadow = true;
  arch.add(round);
  const mesh = new T.InstancedMesh(
    new T.BoxGeometry(),
    new T.MeshLambertMaterial(),
    pieces.length,
  );
  pieces.forEach(([m, c], i) => {
    mesh.setMatrixAt(i, m);
    mesh.setColorAt(i, new T.Color(c));
  });
  mesh.castShadow = mesh.receiveShadow = true;
  arch.add(mesh);
  const bead = new T.Group();
  for (const [r, color] of [
    [1.35, 0xffffff],
    [0.99, 0x1268c7],
  ]) {
    const ball = new T.Mesh(
      new T.SphereGeometry(r, 20, 14),
      new T.MeshBasicMaterial({ color, depthTest: false, depthWrite: false }),
    );
    ball.renderOrder = r > 1 ? 15 : 16;
    bead.add(ball);
  }
  bead.visible = false;
  scene.add(bead);
  const pov = new T.PerspectiveCamera(70, 1, 0.055, 1600);
  const tags = [2, 5].map((id, i) => {
    const tag = document.createElement("button");
    tag.className = "stairTag";
    const diff = Math.round(paths[id].points.at(-1).y - paths[id].points[0].y);
    const jump = $("jump" + id);
    jump.textContent =
      (i ? "② 백인관 계단" : "① 주차장 계단") + "  +" + diff + " m";
    jump.title = paths[id].label + " · 모형의 총 상승 높이 약 " + diff + " m";
    tag.textContent = String(i + 1);
    tag.title = paths[id].label;
    tag.setAttribute("aria-label", paths[id].label + " 확대");
    tag.hidden = true;
    document.body.append(tag);
    tag.onclick = () => $("jump" + id).click();
    return { tag, id };
  });
  let active = false,
    field = false,
    list = [],
    total = 0,
    at = 0,
    view = "all",
    playing = false,
    last = 0,
    speed = 1;
  function locate(x) {
    x = clamp(x, 0, total);
    const s = list.find((s) => x < s.from + s.length - 1e-6) || list.at(-1);
    const local = x - s.from,
      part =
        s.parts.find((p) => local < p.from + p.len - 1e-6) || s.parts.at(-1);
    const t = clamp((local - part.from) / part.len, 0, 1);
    return { p: part.a.clone().lerp(part.b, t), s, part };
  }
  // Allow a paused visitor to look back down a flight or drag to pan the view.
  const back = $("lookBack"),
    canvas = $("map");
  let reverse = false,
    yaw = 0,
    pitch = 0,
    drag = null;
  function faceForward() {
    reverse = false;
    yaw = 0;
    pitch = 0;
    drag = null;
  }
  function look() {
    const { p, s } = locate(at);
    const eye = p.clone().addScaledVector(Y, base + 1.6);
    const dir = reverse
      ? locate(at - 4.3).p.sub(locate(at + 0.55).p)
      : locate(at + 3.8).p.sub(locate(at - 1.35).p);
    if (dir.lengthSq() < 0.01) dir.copy(locate(0).p).sub(locate(2).p);
    dir.y -= (reverse ? 0.205 : 0.115) * Math.hypot(dir.x, dir.z);
    if (!reverse && !field && at > total - 4.5)
      dir.lerp(new V(0, 0.55, -3), clamp((at - total + 4.5) / 3.2, 0, 1));
    const spherical = new T.Spherical().setFromVector3(dir);
    spherical.theta += yaw;
    spherical.phi = clamp(spherical.phi + pitch, 0.12, Math.PI - 0.12);
    pov.position.copy(eye);
    pov.lookAt(eye.clone().add(dir.setFromSpherical(spherical)));
    const reset = reverse || Math.abs(yaw) + Math.abs(pitch) > 0.01;
    back.hidden = view !== "eye" && !(view === "near" && s.stairs);
    back.textContent = reset
      ? "↑ 진행 방향 보기"
      : s.stairs
        ? "↶ 위에서 내려다보기"
        : "↶ 뒤돌아보기";
    back.setAttribute("aria-pressed", reset);
  }
  back.onclick = () => {
    pause();
    const { s } = locate(at);
    if (reverse || Math.abs(yaw) + Math.abs(pitch) > 0.01) faceForward();
    else {
      if (s.stairs) at = s.from + s.length - 0.025;
      reverse = true;
    }
    if (view !== "eye") setView("eye");
    else motion();
  };
  canvas.addEventListener("pointerdown", (e) => {
    if (!active || view !== "eye" || !e.isPrimary || e.button !== 0) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw, pitch };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) < 3) return;
    pause();
    yaw = drag.yaw + dx * 0.005;
    pitch = clamp(drag.pitch - dy * 0.005, -1.9, 1.9);
    look();
    render();
  });
  canvas.addEventListener("lostpointercapture", () => {
    drag = null;
  });
  function motion() {
    const { p, s, part } = locate(at);
    bead.position.copy(p);
    bead.position.y += base + 0.7;
    look();
    const isEnd = at >= total - 0.001;
    const current =
      s.k === 0 && part.kind === "건널목"
        ? "전광판 앞 도로"
        : s.k === 1 && part.from < 11
          ? "전광판 옆 보행로"
          : s.k === 1 && part.from < 40
            ? "주차장 통로"
            : s.k === 1
              ? "풋살장 옆길"
              : s.label;
    $("walkName").textContent = isEnd
      ? field
        ? "종합운동장 입구 도착"
        : "호심관 도착"
      : current;
    $("walkPosition").textContent =
      Math.round(at) + " / " + Math.round(total) + " m";
    $("walkHeight").textContent = "표고 약 " + Math.round(p.y) + " m";
    $("walkType").textContent = isEnd
      ? "정문 대비 +" + Math.round(p.y - list[0].points[0].y) + " m"
      : s.stairs
        ? part.kind === "계단참"
          ? "계단참 " + part.number + " · 평탄"
          : part.number +
            " / " +
            s.flights.length +
            " 구간 · 약 " +
            Math.round((Math.atan(part.grade) * 180) / Math.PI) +
            "°"
        : Math.abs(part.grade) < 0.002
          ? "평탄"
          : (part.grade > 0 ? "오르막 " : "내리막 ") +
            Math.abs(part.grade * 100).toFixed(1) +
            "%";
    $("walkType").classList.toggle("steep", s.stairs && !isEnd);
    $("walkSlider").value = at;
    $("walkSlider").setAttribute(
      "aria-valuetext",
      Math.round(at) + "m " + current + " " + $("walkType").textContent,
    );
    const x = 4 + (332 * at) / total,
      y = 55 - (p.y - 78) * 1.8;
    $("wCursor").setAttribute("x1", x);
    $("wCursor").setAttribute("x2", x);
    $("wDot").setAttribute("cx", x);
    $("wDot").setAttribute("cy", y);
    for (const id of [2, 5])
      $("jump" + id).setAttribute("aria-pressed", s.k === id);
    if (view === "near") {
      // Ease the focus towards each staircase before reaching it, so that both
      // the landing and the top stay in frame during playback.
      let center = p;
      for (const id of [2, 5]) {
        const flight = paths[id],
          d = at - flight.from;
        const weight = clamp(1 - Math.max(0, -d, d - flight.length) / 11, 0, 1);
        if (weight)
          center = p
            .clone()
            .lerp(locate(flight.from + flight.length * 0.5).p, weight * 0.84);
      }
      fit(center, s);
    }
    render();
  }
  function pause() {
    playing = false;
    last = 0;
    $("playWalk").textContent = at >= total - 0.001 ? "↻ 다시" : "▶ 재생";
  }
  function setView(next, instant = false) {
    if (next !== "eye") faceForward();
    view = next;
    tags.forEach(({ tag }) => (tag.hidden = next !== "all"));
    for (const tag of ["all", "near", "eye"])
      $(tag + "Walk").setAttribute("aria-pressed", tag === next);
    document.body.classList.toggle("eye", next === "eye");
    document.body.classList.toggle("near", next === "near");
    for (const s of list)
      s.group.children.forEach(
        (m, i) =>
          (m.visible =
            i < 2
              ? view === "all"
              : i === 2
                ? view === "near"
                : view !== "all"),
      );
    bead.visible = next !== "eye";
    frame(next, instant);
    motion();
  }
  function start(
    useField = false,
    wanted = "all",
    initial = 0,
    instant = false,
  ) {
    activate();
    faceForward();
    active = true;
    field = useField;
    document.body.classList.add("walking");
    $("walkPanel").hidden = false;
    $("walk").setAttribute("aria-pressed", true);
    $("toField").setAttribute("aria-pressed", field);
    $("toHosim").setAttribute("aria-pressed", !field);
    list = paths.filter((s) => (field ? s.k !== 8 : s.k < 9));
    total = 0;
    let graph = "";
    for (const s of list) {
      s.from = total;
      total += s.length;
      s.group.visible = true;
      const shape = [s.parts[0].a, ...s.parts.map((p) => p.b)].map((p, i) => [
        s.from + (i ? s.parts[i - 1].from + s.parts[i - 1].len : 0),
        55 - (p.y - 78) * 1.8,
      ]);
      s.plot = shape;
    }
    for (const s of list) {
      const from = 4 + (332 * s.from) / total;
      const shape = s.plot.map(([x, y]) => [4 + (x * 332) / total, y]);
      const line = "M" + shape.join(" L");
      graph +=
        '<path d="' +
        line +
        " V58 H" +
        from +
        'Z" fill="' +
        (s.stairs ? "#ffe0c4" : "#d9eee6") +
        '"/><path d="' +
        line +
        '" stroke="' +
        (s.stairs ? "#df611b" : "#0c7862") +
        '" fill="none" stroke-width="2.5" stroke-linejoin="round"/>';
    }
    $("walkGraph").innerHTML =
      graph +
      '<line id="wCursor" y1="2" y2="59" stroke="#164673" stroke-dasharray="3 2"/><circle id="wDot" r="4" fill="#1268c7" stroke="#fff" stroke-width="1.3"/>';
    at = clamp(initial, 0, total);
    pause();
    $("walkSlider").max = total;
    $("walkEnd").textContent =
      (field ? "운동장 " : "호심관 ") +
      Math.round(list.at(-1).points.at(-1).y) +
      " m";
    setView(wanted, instant);
  }
  function stop() {
    if (!active) return;
    pause();
    faceForward();
    back.hidden = true;
    tags.forEach(({ tag }) => (tag.hidden = true));
    active = false;
    bead.visible = false;
    ribbons.forEach((g) => (g.visible = false));
    $("walkPanel").hidden = true;
    $("walk").setAttribute("aria-pressed", false);
    document.body.classList.remove("walking", "eye", "near");
    frame("exit");
  }
  function tick(time) {
    if (!active || !playing) return;
    if (last) {
      const state = locate(at);
      const pace = state.s.stairs ? 0.72 : 1.35;
      at = Math.min(
        total,
        at + pace * speed * Math.min(0.25, (time - last) / 1000),
      );
      if (at >= total) pause();
      motion();
    }
    last = time;
  }
  $("playWalk").onclick = () => {
    if (playing) return pause();
    if (at >= total - 0.001) at = 0;
    faceForward();
    last = 0;
    playing = true;
    $("playWalk").textContent = "Ⅱ 정지";
    motion();
  };
  $("walkSpeed").onclick = () => {
    speed = speed === 1 ? 4 : speed === 4 ? 8 : 1;
    $("walkSpeed").textContent = speed + "×";
    $("walkSpeed").setAttribute("aria-label", "재생 속도 " + speed + "배");
  };
  for (const v of ["all", "near", "eye"])
    $(v + "Walk").onclick = () => {
      faceForward();
      setView(v);
    };
  for (const id of [2, 5])
    $("jump" + id).onclick = () => {
      pause();
      faceForward();
      at = paths[id].from + 0.1;
      setView(view === "eye" ? "eye" : "near");
    };
  $("walkSlider").oninput = (e) => {
    faceForward();
    at = Number(e.target.value);
    if (total - at < 0.06) at = total;
    pause();
    motion();
  };
  $("toHosim").onclick = () => start(false, view, at);
  $("toField").onclick = () => start(true, view, at);
  return {
    start,
    stop,
    tick,
    pause,
    profile: (useField) => develop(paths, useField),
    setRelief(k, datum) {
      round.position.y = datum * (1 - k);
      round.scale.y = k;
      const m = new T.Matrix4();
      pieces.forEach(([original, _, site], i) => {
        m.copy(original);
        const data = m.elements;
        if (site != null) data[13] += (site - datum) * (k - 1);
        else {
          for (const j of [1, 5, 9]) data[j] *= k;
          data[13] = datum + (data[13] - datum) * k;
        }
        mesh.setMatrixAt(i, m);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    },
    get position() {
      return at;
    },
    get active() {
      return active;
    },
    get field() {
      return field;
    },
    get view() {
      return view;
    },
    get eye() {
      return active && view === "eye";
    },
    draw(renderer, width, height) {
      pov.aspect = width / height;
      pov.fov = pov.aspect < 0.85 ? 88 : 69;
      pov.updateProjectionMatrix();
      renderer.render(scene, pov);
    },
    scale(ratio, camera, width, height) {
      bead.scale.setScalar(clamp(6 / ratio, 0.14, 4));
      if (!active || view !== "all") return;
      tags.forEach(({ tag, id }) => {
        const p = locate(paths[id].from + paths[id].length * 0.5).p.project(
          camera,
        );
        tag.style.left = ((1 + p.x) * width) / 2 + "px";
        tag.style.top = ((1 - p.y) * height) / 2 + "px";
        tag.hidden = Math.abs(p.x) > 0.97 || Math.abs(p.y) > 0.95;
      });
    },
    resize() {
      if (active) setView(view, true);
    },
  };
}
