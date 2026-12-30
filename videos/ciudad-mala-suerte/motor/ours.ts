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
  const sad = face(false), glad = face(true);
  body.add(sad, glad); cloud.add(body); holder.add(cloud);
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
      const ap = p.appear === undefined ? 1 : f < p.appear ? 0 : back((f - p.appear) / 9);
      cloud.position.set(x, y + Math.sin(f * .11 + seed) * .1, z);
      body.scale.set(k * sx * ap + 1e-4, k * sy * ap + 1e-4, k * ap + 1e-4);
      body.rotation.z = Math.sin(f * .09 + seed) * .035 + (hop ? (hop.to[0] > at[0] ? -1 : 1) * air * .28 : 0) + (f > heavy ? Math.sin(f * 1.9) * .02 : 0);
      const happy = f >= (p.happyAt ?? (p.happy ? -1 : 1e9));
      glad.visible = happy; sad.visible = !happy;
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
  const wall = M(p.wall ?? "#ffd27a", .9), trim = M(p.trim ?? "#fff8ea", .8), glass = M("#8fdcf7", .15, { metalness: .1, emissive: "#6fc4ea", emissiveIntensity: .25 }), dark = M(p.base ?? "#c9824a", .9);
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
