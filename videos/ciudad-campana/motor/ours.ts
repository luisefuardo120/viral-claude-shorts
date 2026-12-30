// Curiosfera effects: a cloud with a face that hops between people, growing flowers, puddles, lightning, shopfronts.
import * as THREE from "three";
import { vfx } from "./index";
import { rng } from "../core/rng";

const M = (color: string, rough = 0.75, extra: Record<string, unknown> = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
const c01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => { const k = c01(x); return k * k * (3 - 2 * k); };
const back = (x: number) => { const k = c01(x) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; }; // overshoot, settles on 1
const mesh = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, p: number[], s = [1, 1, 1], r = [0, 0, 0], shadow = true) => {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(p[0], p[1], p[2]); m.scale.set(s[0], s[1], s[2]); m.rotation.set(r[0], r[1], r[2]);
  m.castShadow = shadow; m.receiveShadow = shadow; g.add(m); return m;
};

vfx.add("nube", (p, seed) => {
  const r = rng(seed + 3), holder = new THREE.Group(), cloud = new THREE.Group(), body = new THREE.Group();
  const at: number[] = p.pos ?? [0, 7.8, 0], k = (p.size ?? 3.4) / 3.4, dark = p.dark ?? 0.6;
  const mix = (a: string, b: string) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), dark).getHexString();
  const top = M(mix("#ffffff", "#7d89a8"), 1, { emissive: mix("#ffffff", "#6b7696"), emissiveIntensity: 0.22 });
  const low = M(mix("#dfeaff", "#56607f"), 1, { emissive: mix("#cfe0ff", "#4a5270"), emissiveIntensity: 0.2 });
  const ball = new THREE.SphereGeometry(1, 28, 20);
  const puffs = [[0, .15, 0, 1.12], [-.95, -.05, 0, .82], [.95, -.05, 0, .82], [-.5, .62, -.1, .74], [.48, .7, -.1, .8], [-1.6, -.28, 0, .52], [1.6, -.28, 0, .52], [0, .95, -.25, .62], [-.55, -.2, .4, .66], [.55, -.2, .4, .66], [-1.15, .4, -.3, .55], [1.2, .42, -.3, .55]];
  for (const q of puffs) mesh(body, ball, top, [q[0], q[1], q[2]], [q[3] * (1 + .05 * r()), q[3] * .92, q[3] * .85]);
  for (const x of [-1.2, -.6, 0, .6, 1.2]) mesh(body, ball, low, [x, -.52, .02], [.6, .3, .62]);
  // face
  const face = (happy: boolean) => {
    const g = new THREE.Group(), ink = M("#1d2033", .4), white = new THREE.MeshBasicMaterial({ color: "#ffffff" });
    for (const s of [-1, 1]) {
      mesh(g, ball, ink, [s * .42, .12, 1.0], [.15, .21, .08], [0, 0, 0], false);
      mesh(g, ball, white, [s * .42 - .05, .2, 1.08], [.055, .065, .02], [0, 0, 0], false);
      if (!happy) mesh(g, new THREE.CapsuleGeometry(.055, .36, 6, 10), ink, [s * .44, .43, 1.0], [1, 1, 1], [0, 0, s * (Math.PI / 2 - .5) + (s < 0 ? 0 : Math.PI)], false);
      else mesh(g, ball, M("#ff8fae", .8), [s * .72, -.12, .93], [.15, .09, .05], [0, 0, 0], false);
    }
    mesh(g, new THREE.TorusGeometry(.2, .05, 10, 24, Math.PI), ink, [0, happy ? -.12 : -.3, 1.05], [1, 1, 1], [0, 0, happy ? Math.PI : 0], false);
    return g;
  };
  const ink2 = M("#1d2033", .4), wht = M("#ffffff", .5);
  const scared = new THREE.Group(), asleep = new THREE.Group();
  for (const q of [-1, 1]) {
    mesh(scared, ball, wht, [q * .42, .14, .98], [.25, .3, .08], [0, 0, 0], false); mesh(scared, ball, ink2, [q * .42, .12, 1.06], [.1, .12, .04], [0, 0, 0], false);
    mesh(asleep, new THREE.TorusGeometry(.17, .045, 8, 20, Math.PI), ink2, [q * .42, .16, 1.02], [1, 1, 1], [0, 0, Math.PI], false);
  }
  mesh(scared, ball, ink2, [0, -.27, 1.04], [.11, .15, .05], [0, 0, 0], false); mesh(asleep, ball, ink2, [0, -.2, 1.04], [.1, .09, .05], [0, 0, 0], false);
  const faces: Record<string, THREE.Group> = { triste: face(false), feliz: face(true), susto: scared, dormida: asleep };
  for (const q of Object.values(faces)) body.add(q);
  if (p.bow) { const bw = M("#ff4f8b", .6, { emissive: "#ff4f8b", emissiveIntensity: .2 }); for (const q of [-1, 1]) mesh(body, new THREE.ConeGeometry(.27, .46, 16), bw, [.72 + q * .24, 1.42, .45], [1, 1, .55], [0, 0, q * Math.PI / 2], false); mesh(body, ball, bw, [.72, 1.42, .5], [.13, .13, .13], [0, 0, 0], false); }
  cloud.add(body); holder.add(cloud);
  // rain: instanced streaks + drops bouncing on the ground
  const n = Math.round(170 * k * k), nl = p.heavy !== undefined ? n * 2 : n;
  const drops = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.028, .55, 3, 6), new THREE.MeshBasicMaterial({ color: "#d4f1ff", transparent: true, opacity: .8 }), nl);
  const spl = new THREE.InstancedMesh(new THREE.SphereGeometry(.055, 6, 5), new THREE.MeshBasicMaterial({ color: "#eefaff" }), nl);
  drops.frustumCulled = spl.frustumCulled = false;
  const D = Array.from({ length: nl }, () => [(r() - .5) * 3.3 * k, (r() - .5) * 1.9 * k, r(), .42 + r() * .16, r() * 6.28]);
  holder.add(drops, spl);
  const o = new THREE.Object3D(), hop = p.hop, wet = p.rain ?? .55, heavy = p.heavy ?? 1e9, drizzle = p.rainTo ?? 1e9;
  return {
    object: holder,
    update: (f) => {
      let x = at[0], y = at[1], z = at[2], sx = 1, sy = 1, air = 0;
      if (hop) {
        const u = c01((f - hop.f0) / (hop.f1 - hop.f0)), e = smooth(u);
        const pre = f < hop.f0 ? c01((f - hop.f0 + 5) / 5) : 0, land = f > hop.f1 ? Math.exp(-(f - hop.f1) * .22) * Math.cos((f - hop.f1) * .75) : 0;
        x += (hop.to[0] - x) * e; z += (hop.to[1] - z) * e; y += Math.sin(Math.PI * u) * 1.5 - pre * .25;
        air = u > 0 && u < 1 ? Math.sin(Math.PI * u) : 0;
        sx = 1 + pre * .16 + land * .22 + air * .1; sy = 1 - pre * .2 - land * .24 + air * .06;
      }
      if (p.keys) { // [frame, x, y, z] waypoints with eased moves
        const q = p.keys as number[][]; let i = 0; while (i < q.length - 2 && f >= q[i + 1][0]) i++;
        const A = q[i], B = q[Math.min(i + 1, q.length - 1)], e = B[0] > A[0] ? smooth((f - A[0]) / (B[0] - A[0])) : 1; x = A[1] + (B[1] - A[1]) * e; y = A[2] + (B[2] - A[2]) * e; z = A[3] + (B[3] - A[3]) * e;
        const v = B[0] > A[0] ? e * (1 - e) * 4 : 0; sx *= 1 + .14 * v; sy *= 1 - .08 * v;
      }
      if (p.squash) { sx *= p.squash[0]; sy *= p.squash[1]; }
      const ap = p.appear === undefined ? 1 : f < p.appear ? 0 : back((f - p.appear) / 9);
      cloud.position.set(x, y + Math.sin(f * .11 + seed) * .1, z);
      body.scale.set(k * sx * ap + 1e-4, k * sy * ap + 1e-4, k * ap + 1e-4);
      body.rotation.z = Math.sin(f * .09 + seed) * .035 + (hop ? (hop.to[0] > at[0] ? -1 : 1) * air * .28 : 0) + (f > heavy ? Math.sin(f * 1.9) * .02 : 0);
      let now = f >= (p.happyAt ?? (p.happy ? -1 : 1e9)) ? "feliz" : "triste"; for (const q of (p.moods ?? []) as [number, string][]) if (f >= q[0]) now = q[1];
      for (const q in faces) faces[q].visible = q === now;
      if (p.tremble) body.position.x = Math.sin(f * 2.3) * .05; if (now === "dormida") body.scale.multiplyScalar(1 + .05 * Math.sin(f * .22));
      const amount = ap < .9 || air > .02 || f > drizzle ? 0 : f >= heavy ? 1 : wet * (p.heavy !== undefined ? .5 : 1), fall = y - .6 * k;
      for (let i = 0; i < nl; i++) {
        const d = D[i], u = ((f * d[3] / fall) + d[2]) % 1, on = i / nl < amount ? 1 : 0;
        o.rotation.set(0, 0, 0); o.position.set(x + d[0], fall * (1 - u), z + d[1]); o.scale.setScalar(on); o.updateMatrix(); drops.setMatrixAt(i, o.matrix);
        const v = u * 4, live = on && v < 1 ? 1 : 0; // the first quarter of each fall shows the previous drop splashing
        o.position.set(x + d[0] + Math.cos(d[4]) * v * .32, .06 + Math.sin(Math.PI * Math.min(1, v)) * .3, z + d[1] + Math.sin(d[4]) * v * .32); o.scale.setScalar(live * (1 - v * .6)); o.updateMatrix(); spl.setMatrixAt(i, o.matrix);
      }
      drops.instanceMatrix.needsUpdate = spl.instanceMatrix.needsUpdate = true;
    },
  };
});

vfx.add("charco", (p, seed) => {
  const g = new THREE.Group(), r = rng(seed), at = p.pos ?? [0, 0], R = p.r ?? 2.2;
  const s = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, q = R * (1 + .1 * Math.sin(a * 3 + seed) + .06 * Math.sin(a * 5)); i ? s.lineTo(Math.cos(a) * q, Math.sin(a) * q * .62) : s.moveTo(Math.cos(a) * q, Math.sin(a) * q * .62); }
  mesh(g, new THREE.ShapeGeometry(s), new THREE.MeshStandardMaterial({ color: "#7cc4ee", roughness: .08, metalness: .25, transparent: true, opacity: .72, emissive: "#3f8fc4", emissiveIntensity: .25 }), [at[0], .045, at[1]], [1, 1, 1], [-Math.PI / 2, 0, 0], false).receiveShadow = true;
  const rings = Array.from({ length: 7 }, () => ({ m: mesh(g, new THREE.RingGeometry(.86, 1, 28), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true }), [at[0] + (r() - .5) * R * 1.2, .06, at[1] + (r() - .5) * R * .65], [1, 1, 1], [-Math.PI / 2, 0, 0], false), o: r() * 18 }));
  return { object: g, update: (f) => { const q = p.grow ? smooth((f - p.grow[0]) / (p.grow[1] - p.grow[0])) : 1; g.visible = q > .01; g.scale.set(q || 1e-3, 1, q || 1e-3); for (const x of rings) { const u = ((f + x.o) % 18) / 18; x.m.scale.setScalar(.08 + u * .55); (x.m.material as THREE.MeshBasicMaterial).opacity = .75 * (1 - u); } } };
});

vfx.add("rayo", (p) => {
  const g = new THREE.Group(), [x, y, z] = p.pos ?? [0, 7, -2], f0 = p.at ?? 0, q = p.size ?? 1;
  const pts = [[0, 0], [.9, 0], [.35, -1.7], [1.15, -1.7], [-.55, -5], [-.05, -2.5], [-.8, -2.5]], s = new THREE.Shape(); pts.forEach((a, i) => (i ? s.lineTo(a[0] * q, a[1] * q) : s.moveTo(a[0] * q, a[1] * q)));
  const m = mesh(g, new THREE.ExtrudeGeometry(s, { depth: .25, bevelEnabled: false }), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffe14a").multiplyScalar(1.15) }), [x, y, z], [1, 1, 1], [0, 0, 0], false);
  const l = new THREE.PointLight("#fff6c8", 0, 60, 1.2); l.position.set(x, y - 1, z + 6); g.add(l);
  return { object: g, update: (f) => { const d = f - f0, on = (d >= 0 && d < 3) || (d >= 5 && d < 9); m.visible = on; l.intensity = on ? (d < 3 ? 14 : 8) : 0; } };
});

vfx.add("toque", (p) => { // star burst where a hand touches somebody
  const g = new THREE.Group(), [x, y, z] = p.pos, f0 = p.at ?? 0, mat = new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff07a").multiplyScalar(1.3) });
  const rays = Array.from({ length: 9 }, (_, i) => { const a = i / 9 * Math.PI * 2; return { a, m: mesh(g, new THREE.CapsuleGeometry(.07, .5, 4, 8), mat, [x, y, z], [1, 1, 1], [0, 0, a - Math.PI / 2], false) }; });
  return { object: g, update: (f) => { const u = (f - f0) / 9; g.visible = u >= 0 && u < 1; const e = 1 - (1 - c01(u)) ** 3; for (const q of rays) { q.m.position.set(x + Math.cos(q.a) * (.3 + e * 1.25), y + Math.sin(q.a) * (.3 + e * 1.25), z); q.m.scale.setScalar(Math.max(.01, 1 - u)); } } };
});

vfx.add("flor", (p, seed) => {
  const g = new THREE.Group(), pl = new THREE.Group(), [x, z] = p.pos, h = p.h ?? 2.4, q = p.head ?? .55, stem = M("#37a546", .8), pet = M(p.color ?? "#ff4d6d", .6, { emissive: p.color ?? "#ff4d6d", emissiveIntensity: .12 }), ball = new THREE.SphereGeometry(1, 18, 12);
  g.position.set(x, .1, z);
  mesh(pl, new THREE.CylinderGeometry(.07, .1, h, 10), stem, [0, h / 2, 0]);
  for (const s of [-1, 1]) mesh(pl, ball, stem, [s * .36, h * (s > 0 ? .42 : .28), 0], [.4, .1, .19], [0, 0, s * .55]);
  const head = new THREE.Group(); head.position.set(0, h, .08); head.rotation.x = -.12; pl.add(head);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; mesh(head, ball, pet, [Math.cos(a) * q * .85, Math.sin(a) * q * .85, 0], [q * .52, q * .34, q * .16], [0, 0, a]); }
  mesh(head, ball, M("#ffc629", .7), [0, 0, .06], [q * .46, q * .46, q * .28]);
  g.add(pl);
  const f0 = p.grow?.[0], f1 = p.grow?.[1];
  return { object: g, update: (f) => { const u = f0 === undefined ? 1 : c01((f - f0) / (f1 - f0)), a = u <= 0 ? 0 : back(u); pl.scale.set(.35 + .65 * c01(u * 1.6), Math.max(.12, a), .35 + .65 * c01(u * 1.6)); head.scale.setScalar(Math.max(.05, f0 === undefined ? 1 : back((u - .35) / .65) * (u > .35 ? 1 : 0))); pl.rotation.z = Math.sin(f * .1 + seed + x) * .05; } };
});

vfx.add("fachada", (p) => { // a shopfront or a cottage behind the actors
  const g = new THREE.Group(), W = p.w ?? 17, H = p.h ?? 13, box = new THREE.BoxGeometry(1, 1, 1);
  const b = (m: THREE.Material, x: number, y: number, z: number, w: number, h: number, d: number, r = [0, 0, 0]) => mesh(g, box, m, [x, y, z], [w, h, d], r);
  g.position.set(p.pos?.[0] ?? 0, 0, p.pos?.[1] ?? -8);
  const wall = M(p.wall ?? "#ffd27a", .9), trim = M(p.trim ?? "#fff8ea", .8), glass = M(p.lit ? "#ffdf94" : "#8fdcf7", .15, { metalness: .1, emissive: p.lit ? "#ffb93a" : "#6fc4ea", emissiveIntensity: p.lit ? .85 : .25 }), dark = M(p.base ?? "#c9824a", .9);
  b(wall, 0, H / 2, -1, W, H, 2); b(dark, 0, .5, .08, W, 1, .3); b(trim, 0, H + .2, -.7, W + .8, .6, 2.8);
  for (const s of [-1, 1]) b(trim, s * W / 2, H / 2, .02, .5, H, .3);
  for (const x of [-W * .32, 0, W * .32]) { b(trim, x, H - 2.4, .05, 2.7, 2.9, .25); b(glass, x, H - 2.4, .16, 2.2, 2.4, .1); b(trim, x, H - 2.4, .24, .14, 2.4, .08); b(trim, x, H - 2.4, .24, 2.2, .14, .08); b(M(p.accent ?? "#e2574c"), x, H - 4.05, .4, 2.5, .45, .7); const f = new THREE.SphereGeometry(.24, 10, 8); for (let i = -2; i <= 2; i++) mesh(g, f, M(["#ff5d8f", "#ffd23f", "#ffffff"][(i + 2) % 3]), [x + i * .45, H - 3.72, .5]); }
  b(trim, 0, 2.7, .05, 3, 5.2, .3); b(M(p.door ?? "#a8553a", .7), 0, 2.55, .2, 2.4, 4.8, .2); mesh(g, new THREE.SphereGeometry(.14, 12, 8), M("#ffd24a", .3), [.85, 2.4, .38]);
  for (const s of [-1, 1]) {
    const x = s * W * .32; b(trim, x, 3.1, .05, 4, 3.6, .3); b(glass, x, 3.1, .18, 3.5, 3.1, .12);
    if (p.kind === "pan") for (let j = 0; j < 6; j++) { const m = mesh(g, new THREE.CapsuleGeometry(.23, .5, 6, 12), M(j % 2 ? "#d98a3d" : "#f0b05e", .7), [x - 1.1 + (j % 3) * 1.1, 2.1 + Math.floor(j / 3) * 1.35, .45], [1, 1, 1], [0, 0, 1.45]); m.castShadow = false; }
    if (p.kind === "pan") for (const y of [1.82, 3.17]) b(M("#8a5a34"), x, y, .4, 3.4, .1, .5);
  }
  if (p.awning) for (let i = 0; i < 12; i++) b(M(i % 2 ? "#ffffff" : p.awning, .85), -W / 2 + (i + .5) * W / 12, 6.0, 1.1, W / 12, .16, 2.9, [.42, 0, 0]);
  if (p.sign) {
    const c = document.createElement("canvas"); c.width = 1024; c.height = 200; const t = c.getContext("2d")!;
    t.fillStyle = p.signColor ?? "#b5332b"; t.fillRect(0, 0, 1024, 200); t.strokeStyle = "#ffe9b0"; t.lineWidth = 14; t.strokeRect(14, 14, 996, 172);
    t.fillStyle = "#fff6dc"; t.font = "900 118px Poppins, 'DejaVu Sans', sans-serif"; t.textAlign = "center"; t.textBaseline = "middle"; t.fillText(p.sign, 512, 108, 920);
    const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace; tx.anisotropy = 8;
    mesh(g, new THREE.PlaneGeometry(9, 1.76), new THREE.MeshStandardMaterial({ map: tx, roughness: .7, emissive: "#ffffff", emissiveMap: tx, emissiveIntensity: .25 }), [0, 7.75, .42]); b(dark, 0, 7.75, .25, 9.2, 1.95, .3);
  }
  return { object: g, update: () => {} };
});

const B1 = new THREE.BoxGeometry(1, 1, 1);
vfx.add("cuarto", (p) => { // grandma's room: wallpaper, wooden floor, rug, picture, window, lamp
  const g = new THREE.Group(), b = (c: string, x: number, y: number, z: number, w: number, h: number, d: number) => mesh(g, B1, M(c, .85), [x, y, z], [w, h, d]);
  const wall = p.wall ?? "#8fd3c8", z0 = -4.6;
  b(wall, 0, 8, z0 - .3, 30, 16, .5); for (let i = -9; i <= 9; i++) b(p.wall2 ?? "#a5e0d6", i * 1.5, 9, z0 - .04, .55, 14, .05); b("#fff6e6", 0, 1, z0, 30, 2, .2); b("#e8c79a", 0, 2.1, z0 + .05, 30, .2, .35);
  for (let i = -10; i <= 10; i++) b(i % 2 ? "#c98a55" : "#bd7d49", i * 1.4, .05, 3, 1.38, .14, 16);
  mesh(g, new THREE.CylinderGeometry(3.6, 3.6, .08, 40), M("#ff8fb1", .95), [p.rugX ?? 0, .16, 1.2], [1, 1, .7]); mesh(g, new THREE.CylinderGeometry(2.7, 2.7, .1, 40), M("#fff0d0", .95), [p.rugX ?? 0, .17, 1.2], [1, 1, .7]);
  if (p.picture !== undefined) { const x = p.picture; b("#d99a3d", x, 8.2, z0 + .1, 2.6, 2.1, .2); b("#bfeaff", x, 8.2, z0 + .22, 2.2, 1.7, .06); for (const q of [[-.4, 0, .4], [.1, .15, .5], [.55, 0, .35]]) mesh(g, new THREE.SphereGeometry(q[2], 14, 10), M("#ffffff"), [x + q[0], 8.15 + q[1], z0 + .27], [1, .8, .2]); }
  if (p.window !== undefined) { const x = p.window; b("#fffaf0", x, 6.6, z0 + .05, 4.4, 4.6, .3); mesh(g, B1, M(p.glass ?? "#8fe0ff", .2, { emissive: p.glass ?? "#8fe0ff", emissiveIntensity: .45 }), [x, 6.6, z0 + .2], [3.8, 4, .1]); b("#fffaf0", x, 6.6, z0 + .28, .2, 4, .1); b("#fffaf0", x, 6.6, z0 + .28, 3.8, .2, .1); for (const q of [-1, 1]) b("#ff6f91", x + q * 2.3, 6.5, z0 + .4, 1, 5.2, .3); }
  if (p.table) { b("#a8643a", 0, 2.3, p.table, 6.4, .3, 2.6); for (const q of [-1, 1]) b("#8a4f2c", q * 2.8, 1.1, p.table, .35, 2.2, 2); for (const q of [-1.7, 1.7]) { mesh(g, new THREE.CylinderGeometry(.75, .6, .1, 24), M("#ffffff", .4), [q, 2.52, p.table + .3]); b("#e8a95a", q, 2.66, p.table + .3, .8, .22, .6); mesh(g, new THREE.CylinderGeometry(.24, .2, .5, 18), M(q < 0 ? "#ff5d5d" : "#4aa8ff", .4), [q * .45, 2.7, p.table + .1]); } }
  if (p.bed) { b("#a8643a", p.bed, 1.1, -2, 5, 1, 4); b("#ffffff", p.bed, 1.9, -2, 4.7, .7, 3.8); b("#7a9bff", p.bed, 2.05, -1.2, 4.8, .7, 2.6); }
  return { object: g, update: () => {} };
});
vfx.add("armario", (p) => { // wardrobe; open: [[frame, 0..1], ...]
  const g = new THREE.Group(), [x, z] = p.pos ?? [0, -3], W = 5.2, H = 7.6, D = 2.4, c = "#a35a34", c2 = "#c9774a", b = (o: THREE.Object3D, col: string, a: number[], s: number[]) => mesh(o, B1, M(col, .75), a, s);
  g.position.set(x, 0, z);
  b(g, "#5c2f1d", [0, H / 2, -D / 2], [W, H, .2]); b(g, c, [0, .3, 0], [W, .6, D]); b(g, c, [0, H, 0], [W + .5, .5, D + .4]); for (const q of [-1, 1]) b(g, c, [q * W / 2, H / 2, 0], [.3, H, D]);
  b(g, c2, [0, H + .5, .1], [W * .6, .6, .5]);
  for (let i = 0; i < 4; i++) { const k = [-2.05, -1.65, 1.65, 2.05][i]; b(g, ["#ff5d8f", "#4aa8ff", "#ffd23f", "#7ed957"][i], [k, 4.9, -.5], [.3, 3, 1.1]); }
  const doors = [-1, 1].map((q) => { const d = new THREE.Group(); d.position.set(q * W / 2, H / 2 + .05, D / 2 + .06); b(d, c2, [-q * W / 4, 0, 0], [W / 2 - .05, H - .7, .2]); for (const y of [-1.6, 1.6]) b(d, c, [-q * W / 4, y, .1], [W / 2 - .7, 2.4, .1]); mesh(d, new THREE.SphereGeometry(.15, 12, 10), M("#ffd24a", .3), [-q * (W / 2 - .3), 0, .2]); g.add(d); return d; });
  return { object: g, update: (f) => { const q = (p.open ?? [[0, 0]]) as number[][]; let i = 0; while (i < q.length - 2 && f >= q[i + 1][0]) i++; const A = q[i], C = q[Math.min(i + 1, q.length - 1)], e = C[0] > A[0] ? smooth((f - A[0]) / (C[0] - A[0])) : 1, o = A[1] + (C[1] - A[1]) * e, sh = p.rattle ? Math.sin(f * 2.1) * .03 * (Math.sin(f * .35) > 0 ? 1 : 0) : 0; doors[0].rotation.y = -o * 2; doors[1].rotation.y = o * 2; g.rotation.z = sh; } };
});
vfx.add("jaula", (p) => { // a bird cage for clouds; follows like any effect
  const g = new THREE.Group(), [x, y, z] = p.pos, r = p.r ?? 1.3, h = p.h ?? 2.6, m = M("#e2b23c", .3, { metalness: .5 });
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; mesh(g, new THREE.CylinderGeometry(.05, .05, h, 8), m, [x + Math.cos(a) * r, y, z + Math.sin(a) * r]); }
  for (const q of [-.5, .5]) mesh(g, new THREE.TorusGeometry(r, .09, 8, 32), m, [x, y + q * h, z], [1, 1, 1], [Math.PI / 2, 0, 0]);
  mesh(g, new THREE.SphereGeometry(r, 20, 8, 0, 6.29, 0, 1.57), M("#c9962a", .4), [x, y + h / 2, z], [1, .45, 1]); mesh(g, new THREE.TorusGeometry(.25, .06, 8, 20), m, [x, y + h / 2 + r * .45 + .22, z]); mesh(g, new THREE.CylinderGeometry(r, r, .15, 28), M("#c9962a", .4), [x, y - h / 2, z]);
  return { object: g, update: () => {} };
});
vfx.add("rio", (p) => { // river bed across the frame: dry and cracked, or full of water
  const g = new THREE.Group(), b = (c: string, x: number, y: number, z: number, w: number, h: number, d: number, r = [0, 0, 0]) => mesh(g, B1, M(c, .95), [x, y, z], [w, h, d], r), r = rng(7);
  b("#79c95a", 0, .1, -9, 60, .5, 9); b("#79c95a", 0, .1, 7.6, 60, .5, 7); b(p.wet ? "#6b5a3c" : "#d9a765", 0, .06, -.8, 60, .1, 9);
  if (!p.wet) { for (let i = 0; i < 60; i++) b("#a87440", (r() - .5) * 26, .13, -.8 + (r() - .5) * 7.6, .4 + r() * 1.6, .03, .09, [0, r() * 3.1, 0]); for (let i = 0; i < 9; i++) mesh(g, new THREE.DodecahedronGeometry(.4 + r() * .4), M("#b9a58c"), [(r() - .5) * 20, .3, -.8 + (r() - .5) * 7]); }
  const w = mesh(g, B1, new THREE.MeshStandardMaterial({ color: "#39b5f0", roughness: .1, metalness: .1, emissive: "#1c86c8", emissiveIntensity: .35 }), [0, .2, -.8], [60, .16, 8.4], [0, 0, 0], false); w.visible = !!p.wet;
  const wav = Array.from({ length: p.wet ? 26 : 0 }, () => ({ m: mesh(g, B1, new THREE.MeshBasicMaterial({ color: "#c9f2ff" }), [0, .3, -.8 + (r() - .5) * 7.6], [.8 + r() * 1.6, .02, .08], [0, 0, 0], false), o: r() * 30 }));
  const bt = new THREE.Group(); bt.position.set(p.boat ?? 2.6, p.wet ? .5 : .45, -.6); bt.rotation.set(0, .5, p.wet ? 0 : -.28); mesh(bt, B1, M("#e2574c"), [0, .3, 0], [3.2, .7, 1.3]); mesh(bt, B1, M("#fff4dc"), [0, .7, 0], [3.4, .15, 1.5]); mesh(bt, B1, M("#8a5a34"), [0, .8, 0], [.4, .1, 1.3]); g.add(bt);
  return { object: g, update: (f) => { for (const q of wav) q.m.position.x = ((q.o + f * .06) % 30) - 15; if (p.wet) bt.position.y = .5 + Math.sin(f * .12) * .08; } };
});
vfx.add("paraguas", (p) => {
  const g = new THREE.Group(), [x, y, z] = p.pos, R = p.r ?? 1.9; for (let i = 0; i < 8; i++) mesh(g, new THREE.SphereGeometry(R, 6, 8, i * Math.PI / 4, Math.PI / 4, 0, 1.25), M(i % 2 ? "#ffffff" : p.color, .7, { side: THREE.DoubleSide }), [x, y - R * .35, z], [1, .62, 1]); mesh(g, new THREE.CylinderGeometry(.06, .06, 3, 8), M("#6b4326"), [x, y - 1.2, z]); mesh(g, new THREE.SphereGeometry(.1, 8, 8), M("#ffd24a"), [x, y + R * .28, z]);
  return { object: g, update: () => {} };
});
vfx.add("cartel", (p) => { // NO CLOUDS sign
  const g = new THREE.Group(), [x, z] = p.pos; mesh(g, new THREE.CylinderGeometry(.13, .13, 6, 10), M("#8a8f9c"), [x, 3, z]); mesh(g, new THREE.CylinderGeometry(1.6, 1.6, .16, 36), M("#ffffff"), [x, 6.4, z + .15], [1, 1, 1], [Math.PI / 2, 0, 0]);
  for (const q of [[-.55, -.1, .5], [0, .12, .65], [.55, -.1, .5]]) mesh(g, new THREE.SphereGeometry(q[2], 16, 12), M("#8fb8dc"), [x + q[0], 6.4 + q[1], z + .26], [1, .85, .15]);
  const rd = M("#e8313a", .6); mesh(g, new THREE.TorusGeometry(1.5, .2, 10, 40), rd, [x, 6.4, z + .3]); mesh(g, B1, rd, [x, 6.4, z + .42], [2.9, .28, .1], [0, 0, -.78]);
  return { object: g, update: () => {} };
});

vfx.add("fuego", (p, seed) => { // chunky cartoon fire: solid tongues in three colours, licking upwards
  const g = new THREE.Group(), r = rng(seed), [x, y, z] = p.pos, q = p.size ?? 2, geo = new THREE.SphereGeometry(1, 14, 12), pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const v = pos.getY(i); if (v > 0) { const t = 1 - v * .92; pos.setX(i, pos.getX(i) * t); pos.setZ(i, pos.getZ(i) * t); pos.setY(i, v * 2.3); } }
  const cols = ["#ff4a12", "#ff8a14", "#ffd21f"].map((c, i) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(1 + i * .08) }));
  const T: { m: THREE.Mesh; o: number; h: number; x: number }[] = [];
  for (let L = 0; L < 3; L++) for (let i = 0; i < 5 - L; i++) { const w = q * (.42 - L * .1), px = (i - (4 - L) / 2) * q * .42; T.push({ m: mesh(g, geo, cols[L], [x + px, y, z + L * .16 * q], [w, w, w * .6], [0, 0, 0], false), o: r() * 9, h: (1.25 - Math.abs(px) / q * .55) * (1 - L * .22), x: x + px }); }
  const l = new THREE.PointLight("#ff9a3c", 0, 26, 1.4); l.position.set(x, y + q, z + 3); if (p.light) g.add(l);
  return { object: g, update: (f) => { const k = p.fade ? 1 - smooth((f - p.fade[0]) / (p.fade[1] - p.fade[0])) : 1; g.visible = k > .02; for (const t of T) { const a = Math.sin(f * .42 + t.o) * .5 + Math.sin(f * .67 + t.o * 2) * .3, w = t.m.userData.w ??= t.m.scale.x; t.m.scale.set(w * k * (1 - a * .1), w * t.h * (1.25 + a * .42) * k, w * .6 * k); t.m.position.x = t.x + Math.sin(f * .3 + t.o) * .07 * q; t.m.rotation.z = Math.sin(f * .36 + t.o) * .16; } l.intensity = (p.light ?? 0) * k * (1 + .15 * Math.sin(f * .9) + .1 * Math.sin(f * 1.7)); } };
});
