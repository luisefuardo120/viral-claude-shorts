// Curiosfera, episode "la campana": clock tower, bell, dam, giant scarf, paper plane, ice cream, bikes, 3D text.
import * as THREE from "three";
import { vfx } from "./index";
import { rng } from "../core/rng";
const M = (color: string, rough = 0.75, extra: Record<string, unknown> = {}) => new THREE.MeshStandardMaterial({ color, roughness: rough, ...extra });
const c01 = (x: number) => Math.max(0, Math.min(1, x)), smooth = (x: number) => { const k = c01(x); return k * k * (3 - 2 * k); };
const back = (x: number) => { const k = c01(x) - 1; return 1 + 2.7 * k * k * k + 1.7 * k * k; };
const BX = new THREE.BoxGeometry(1, 1, 1), SP = new THREE.SphereGeometry(1, 22, 16);
const mesh = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, p: number[], s = [1, 1, 1], r = [0, 0, 0], shadow = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(p[0], p[1], p[2]); m.scale.set(s[0], s[1], s[2]); m.rotation.set(r[0], r[1], r[2]); m.castShadow = m.receiveShadow = shadow; g.add(m); return m; };
const cyl = (a: number, b: number, h: number, n = 24) => new THREE.CylinderGeometry(a, b, h, n);
const keyed = (q: number[][], f: number) => { let i = 0; while (i < q.length - 2 && f >= q[i + 1][0]) i++; const A = q[i], B = q[Math.min(i + 1, q.length - 1)], e = B[0] > A[0] ? smooth((f - A[0]) / (B[0] - A[0])) : 1; return A.map((v, k) => v + (B[k] - v) * e); };
const YARN = ["#ff4d6d", "#ffd23f", "#38b6ff", "#7ed957", "#ff8a1f", "#b06bff", "#ffffff", "#ff70c0"];

const bell = (sz: number, wrap: boolean) => {
  const g = new THREE.Group(), gold = M("#f2b52a", .28, { metalness: .55, emissive: "#a86a08", emissiveIntensity: .25 }), prof = [[0, 0], [.34, -.02], [.5, -.2], [.56, -.6], [.64, -1.05], [.86, -1.42], [.98, -1.55], [.94, -1.64], [.8, -1.58]].map((q) => new THREE.Vector2(q[0], q[1]));
  mesh(g, new THREE.LatheGeometry(prof, 40), M("#f2b52a", .28, { metalness: .55, emissive: "#a86a08", emissiveIntensity: .25, side: THREE.DoubleSide }), [0, 0, 0]);
  mesh(g, new THREE.TorusGeometry(.6, .035, 8, 40), gold, [0, -.82, 0], [1, 1, 1], [Math.PI / 2, 0, 0]); mesh(g, new THREE.TorusGeometry(.17, .06, 8, 20), gold, [0, .12, 0]);
  const cl = new THREE.Group(); mesh(cl, cyl(.04, .04, 1.3, 8), M("#6b4a2a"), [0, -.75, 0]); mesh(cl, SP, M("#8a5a22", .4, { metalness: .4 }), [0, -1.6, 0], [.19, .19, .19]); g.add(cl);
  const sc = new THREE.Group(); if (wrap) { for (let i = 0; i < 9; i++) { const y = -.3 - i * .16, R = i < 4 ? .62 : .66 + (i - 4) * .085; mesh(sc, new THREE.TorusGeometry(R, .125, 10, 36), M(YARN[i % 8], .95), [0, y, 0], [1, 1, .85], [Math.PI / 2 + (i % 2 ? .05 : -.05), 0, 0]); } mesh(sc, SP, M("#ff4d6d", .95), [.3, -1.05, .84], [.24, .2, .14]); for (const q of [-1, 1]) mesh(sc, BX, M(q < 0 ? "#ffd23f" : "#38b6ff", .95), [.3 + q * .2, -1.45, .88], [.24, .75, .08], [0, 0, q * .22]); }
  g.add(sc); g.scale.setScalar(sz); return { g, cl, sc };
};
const swing = (p: any, f: number) => { const q = p.swing; if (!q || f < q[0]) return 0; return Math.sin((f - q[0]) * .24) * (q[1] ?? .45) * Math.min(1, (f - q[0]) / 8) * (q[2] !== undefined ? 1 - smooth((f - q[2]) / 30) : 1); };
const waves = (g: THREE.Object3D, p: any) => { const m = Array.from({ length: 4 }, () => mesh(g, new THREE.TorusGeometry(1, .035, 8, 60), new THREE.MeshBasicMaterial({ color: "#ffe58a", transparent: true }), [0, 0, 0], [1, 1, 1], [0, 0, 0], false)); return (f: number, x: number, y: number, z: number, R: number) => m.forEach((o, i) => { const t = (f - (p.ring ?? 1e9) + i * 13) % 52, u = t / 52; o.visible = f >= (p.ring ?? 1e9) && t >= 0; o.position.set(x, y, z); o.scale.setScalar(R * (.4 + u * 3)); (o.material as THREE.MeshBasicMaterial).opacity = .8 * (1 - u); }); };

vfx.add("campana", (p) => { // the belfry seen from close: two pillars, a beam and the bell
  const g = new THREE.Group(), [x, y, z] = p.pos ?? [0, 8, 0], sz = p.size ?? 3, st = M("#b9a7c9", .9), st2 = M("#9c88b0", .9), wd = M("#7a4a2c", .8);
  for (const s of [-1, 1]) { mesh(g, BX, st, [x + s * sz * 1.75, y - sz * .8, z], [sz * .5, sz * 3.6, sz * .7]); for (let i = 0; i < 5; i++) mesh(g, BX, st2, [x + s * sz * 1.75, y + sz * .8 - i * sz * .7, z + .04], [sz * .54, sz * .08, sz * .72]); }
  mesh(g, BX, wd, [x, y + sz * .28, z], [sz * 3.4, sz * .24, sz * .3]); mesh(g, BX, st, [x, y - sz * 2.35, z], [sz * 4.6, sz * .3, sz * 1.5]); mesh(g, BX, st, [x, y + sz * .95, z], [sz * 4.4, sz * .4, sz * .9]);
  const b = bell(sz, !!p.wrap); b.g.position.set(x, y, z); g.add(b.g); const w = waves(g, p);
  return { object: g, update: (f) => { const a = swing(p, f); b.g.rotation.z = a; b.cl.rotation.z = -a * (p.wrap ? .2 : 1.5); if (p.wrapAt) { const k = back((f - p.wrapAt[0]) / (p.wrapAt[1] - p.wrapAt[0])); b.sc.visible = f >= p.wrapAt[0]; b.sc.scale.set(1 + (1 - k) * 1.1, 1, 1 + (1 - k) * 1.1); b.sc.rotation.y = (1 - k) * 5; } w(f, x, y - sz * .9, z + sz * .6, sz); } };
});
vfx.add("torre", (p) => {
  const g = new THREE.Group(), [x, z] = p.pos ?? [0, -14], H = p.h ?? 17, W = 6.4, wall = M(p.wall ?? "#d8b9e8", .9), tr = M("#fff3dc", .8), roof = M("#6b3fa0", .7), lit = M("#ffe08a", .4, { emissive: "#ffc94a", emissiveIntensity: p.lit ?? 0 }); g.position.set(x, 0, z);
  mesh(g, BX, wall, [0, H / 2, 0], [W, H, W]); for (const s of [-1, 1]) mesh(g, BX, tr, [s * W / 2, H / 2, W / 2], [.6, H, .3]); for (const y of [1, H - 7.6, H]) mesh(g, BX, tr, [0, y, 0], [W + .7, .5, W + .7]);
  mesh(g, BX, M("#7a4a2c"), [0, 2.4, W / 2 + .05], [2.4, 4.6, .3]); for (const y of [7]) { mesh(g, BX, tr, [0, y, W / 2 + .02], [2, 2.4, .2]); mesh(g, BX, lit, [0, y, W / 2 + .1], [1.5, 1.9, .2]); }
  mesh(g, cyl(2.5, 2.5, .3, 44), M("#7a4a2c"), [0, H - 3.8, W / 2 + .1], [1, 1, 1], [Math.PI / 2, 0, 0]); mesh(g, cyl(2.2, 2.2, .3, 44), M("#fffaf0", .6, { emissive: "#fff2c4", emissiveIntensity: p.lit ? .6 : .05 }), [0, H - 3.8, W / 2 + .18], [1, 1, 1], [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; mesh(g, BX, M("#33254a"), [Math.sin(a) * 1.85, H - 3.8 + Math.cos(a) * 1.85, W / 2 + .36], i % 3 ? [.1, .28, .05] : [.18, .42, .05], [0, 0, -a], false); }
  const hand = (l: number, w: number) => { const h = new THREE.Group(); h.position.set(0, H - 3.8, W / 2 + .42); mesh(h, BX, M("#33254a"), [0, l / 2, 0], [w, l, .06], [0, 0, 0], false); g.add(h); return h; }, mh = hand(1.65, .13), hh = hand(1.05, .2);
  for (const a of [-1, 1]) for (const b of [-1, 1]) mesh(g, BX, tr, [a * 2.6, H + 2.4, b * 2.6], [.8, 4.4, .8]); mesh(g, BX, tr, [0, H + 4.8, 0], [W + .5, .6, W + .5]); mesh(g, new THREE.ConeGeometry(5, 5.4, 4), roof, [0, H + 7.8, 0], [1, 1, 1], [0, Math.PI / 4, 0]); mesh(g, SP, M("#ffd24a", .3), [0, H + 10.7, 0], [.35, .35, .35]);
  const b = bell(1.75, !!p.wrap); b.g.position.set(0, H + 4.2, 0); g.add(b.g); const w = waves(g, p);
  return { object: g, update: (f) => { const a = swing(p, f); b.g.rotation.z = a; b.cl.rotation.z = -a; const m = (p.min ?? 0) + (p.tick ? Math.min(0, -p.tick + f * .06) : 0); mh.rotation.z = -m / 60 * 6.283; hh.rotation.z = -m / 720 * 6.283; w(f, 0, H + 2.6, W / 2, 2.2); } };
});
vfx.add("presa", (p, seed) => { // the dam. crack: [[frame, amount 0..1]]; gush: [f0, f1]
  const g = new THREE.Group(), z = p.z ?? -12, H = 17, r = rng(5), con = M(p.wall ?? "#c7ccd8", .92), con2 = M("#aab1c2", .92), wat = M("#2fb0f0", .12, { emissive: "#1c86c8", emissiveIntensity: .35 }), foam = new THREE.MeshBasicMaterial({ color: "#eafaff" });
  mesh(g, BX, con, [0, H / 2, z], [64, H, 3]); for (let i = -7; i <= 7; i++) mesh(g, BX, con2, [i * 4.4, H / 2 - .5, z + 1.7], [.9, H - 1, .9]); for (const y of [4.4, 8.6, 12.8]) mesh(g, BX, con2, [0, y, z + 1.52], [64, .14, .1]);
  mesh(g, BX, M("#e3e7ef"), [0, H + .2, z + .4], [64, .7, 5]); for (let i = -16; i <= 16; i++) mesh(g, BX, M("#e2574c"), [i * 2, H + 1.2, z + 2.6], [.16, 1.5, .16]); mesh(g, BX, M("#e2574c"), [0, H + 1.95, z + 2.6], [64, .18, .2]);
  if (p.broken) mesh(g, BX, wat, [0, H / 2 + 1, z + 1.7], [13, H + 3, 1.6]);
  // gate + channel
  const gx = p.gate ?? 9; mesh(g, BX, M("#6f7b94"), [gx, 3.2, z + 1.8], [6.4, 6.4, .8]); const gate = mesh(g, BX, M("#f0a92e", .5), [gx, 2.8, z + 2.3], [5.2, 5.4, .4]); for (const y of [1.4, 2.8, 4.2]) { const q = mesh(g, BX, M("#c9821a"), [gx, y, z + 2.55], [5.2, .25, .15]); gate.attach(q); }
  const ringG = mesh(g, new THREE.TorusGeometry(.5, .13, 10, 26), M("#5a5f70", .3, { metalness: .5 }), [gx, 5.0, z + 2.8]); gate.attach(ringG);
  const gush = mesh(g, BX, wat, [gx, 1.2, z + 6], [5, 2.2, 9], [.12, 0, 0], false), pool = mesh(g, BX, wat, [0, .16, z + 9.5], [64, .22, 13], [0, 0, 0], false); 
  const dots = Array.from({ length: 150 }, (_, i) => ({ m: mesh(g, SP, i % 3 ? foam : new THREE.MeshBasicMaterial({ color: "#8fdcff" }), [0, 0, 0], [.2, .2, .2], [0, 0, 0], false), a: r(), b: r(), c: r() }));
  // crack: jagged polyline with branches
  const cx = p.cx ?? -1.5, segs: { m: THREE.Mesh; at: number }[] = [], ck = M("#2b2338", 1); const line = (x: number, y: number, n: number, dir: number, w: number, t0: number, dt: number) => { for (let i = 0; i < n; i++) { const nx = x + (i % 2 ? 1 : -1) * (.35 + r() * .5) + dir * .35, ny = y - (.8 + r() * .55), L = Math.hypot(nx - x, ny - y); segs.push({ m: mesh(g, BX, ck, [(x + nx) / 2, (y + ny) / 2, z + 1.56], [w * (1 - i / n * .5), L * 1.12, .12], [0, 0, Math.atan2(nx - x, -(ny - y))], false), at: t0 + dt * i }); if (n > 6 && i % 3 === 2) line(nx, ny, 4, r() > .5 ? 1.8 : -1.8, w * .6, t0 + dt * i, dt); x = nx; y = ny; } }; line(cx, H - .3, 13, 0, .42, 0, 1 / 13);
  const jw = new THREE.MeshStandardMaterial({ color: "#6fd0ff", roughness: .15, emissive: "#3aa8e8", emissiveIntensity: .45, transparent: true, opacity: .82 });
  const jets = [[-1.6, 11.5, .3], [-.6, 7.6, .5], [-2.6, 5.4, .75], [.6, 9.6, .85]].map((q, n) => { // each jet: a thin arc of water falling to the ground, drops running along it, a splash at its foot
    const x = cx + 1.5 + q[0], y = q[1], T = Math.sqrt(y / 5), arc = (u: number) => new THREE.Vector3(x + (n % 2 ? .5 : -.4) * u, y - 5 * (u * T) ** 2, z + 1.6 + 3.1 * u * T);
    const cv = new THREE.CatmullRomCurve3(Array.from({ length: 14 }, (_, i) => arc(i / 13))), tb = [.16, .08].map((r_, i) => mesh(g, new THREE.TubeGeometry(cv, 40, r_, 8), i ? foam : jw, [0, 0, 0], [1, 1, 1], [0, 0, 0], false));
    tb[1].position.set(.07, .06, .05); return { tb, arc, at: q[2], n: 40 * 8 * 6, dr: Array.from({ length: 22 }, () => ({ m: mesh(g, SP, foam, [0, 0, 0], [.1, .1, .1], [0, 0, 0], false), a: r(), b: r() - .5, c: r() })) }; });
  return { object: g, update: (f) => {
    const c = keyed(p.crack ?? [[0, 0], [1, 0]], f)[1]; for (const q of segs) q.m.visible = c > q.at;
    for (const j of jets) { const on = !p.nojets && c > j.at, L = on ? Math.min(1, (c - j.at) * 6) : 0; for (const q of j.tb) { q.visible = on; q.geometry.setDrawRange(0, Math.floor(L * 40) * 48); q.position.x += Math.sin(f * 1.9 + j.at * 9) * .012 - q.position.x * .05; }
      j.dr.forEach((d, i) => { d.m.visible = on && L > .9 || on && i < 10; if (!d.m.visible) return; if (i < 10) { const u = ((d.a + f * .045) % 1) * L; d.m.position.copy(j.arc(u)); d.m.position.x += d.b * .5 * u; d.m.scale.setScalar(.07 + d.c * .08); } else { const u = (d.a + f * .06) % 1, e = j.arc(1), th = d.b * 6.28; d.m.position.set(e.x + Math.cos(th) * u * 1.1, .1 + Math.sin(u * 3.14) * (.4 + d.c * .8), e.z + Math.sin(th) * u * 1.1); d.m.scale.setScalar((.09 + d.c * .13) * (1 - u * .6)); } }); }
    const o = p.gush ? smooth((f - p.gush[0]) / (p.gush[1] - p.gush[0])) : 0; gate.position.y = 2.8 + o * 4.6; gush.visible = o > .05; gush.scale.y = 2.4 * o + .01; pool.visible = o > .3 || !!p.pool; pool.scale.x = p.pool ? 64 : 64 * c01((o - .3) * 1.6);
    dots.forEach((d, i) => { const on = o > .1 && i < 140; d.m.visible = on; if (on) { const u = (d.a + f * .035) % 1; d.m.position.set(gx + (d.b - .5) * (5 + u * 5), 1.4 + Math.sin(u * 3.1) * (1.6 + d.c * 1.8) * o, z + 2.6 + u * 10); d.m.scale.setScalar((.07 + d.c * d.c * .24) * (1 - u * .4)); } });
  } };
});
vfx.add("bufanda", (p) => { // giant knitted scarf along a curve; grow: [f0,f1]; wave: amplitude; pull: jitter
  const g = new THREE.Group(), pts = (p.pts as number[][]).map((q) => new THREE.Vector3(q[0], q[1], q[2])), cv = new THREE.CatmullRomCurve3(pts, false, "catmullrom", .5), N = p.n ?? 90, W = p.w ?? 1.1, len = cv.getLength() / N, mats = YARN.map((c) => M(c, .97)), dk = M("#000000", 1);
  void dk; const rib = Array.from({ length: N }, (_, i) => { const o = new THREE.Group(), m = mats[Math.floor(i / 5) % 8]; mesh(o, BX, m, [0, 0, 0], [W, .14, len * 1.12]); for (const q of [-.36, -.12, .12, .36]) mesh(o, new THREE.CapsuleGeometry(.075 * W, len * .75, 3, 8), m, [q * W, .07, 0], [1, 1, 1], [Math.PI / 2, 0, 0]); g.add(o); return o; });
  const fr = [rib[0], rib[N - 1]].map((o, k) => { for (let i = 0; i < 6; i++) mesh(o, BX, mats[(i + k * 3) % 8], [(i - 2.5) * W * .17, 0, (k ? 1 : -1) * (len / 2 + .22)], [.07, .06, .45]); return o; }); void fr;
  const up = new THREE.Vector3(...((p.up ?? [0, 1, 0]) as [number, number, number])), a = new THREE.Vector3(), t = new THREE.Vector3(), X = new THREE.Vector3(), Y = new THREE.Vector3(), mt = new THREE.Matrix4();
  return { object: g, update: (f) => { const k = p.grow ? smooth((f - p.grow[0]) / (p.grow[1] - p.grow[0])) : 1; rib.forEach((o, i) => { const u = (i + .5) / N; o.visible = u <= k + .001; cv.getPointAt(u, a); cv.getTangentAt(u, t); X.crossVectors(up, t).normalize(); Y.crossVectors(t, X); mt.makeBasis(X, Y, t); o.quaternion.setFromRotationMatrix(mt); const w = (p.wave ?? 0) * Math.sin(u * 14 - f * .22) * Math.min(1, u * 6) + (p.pull ? Math.sin(f * 1.9 + u * 3) * p.pull : 0); o.position.copy(a).addScaledVector(Y, w); }); } };
});
vfx.add("avion", (p) => { // paper plane on keyframes [f,x,y,z]
  const g = new THREE.Group(), s = p.size ?? 1, mk = (a: number[][], c: string) => { const q = new THREE.BufferGeometry(); q.setAttribute("position", new THREE.Float32BufferAttribute(a.flat(), 3)); q.computeVertexNormals(); const m = new THREE.Mesh(q, new THREE.MeshStandardMaterial({ color: c, roughness: .7, side: THREE.DoubleSide, emissive: c, emissiveIntensity: .25 })); m.castShadow = true; g.add(m); };
  mk([[0, 0, 1.3], [-.85, .16, -.75], [-.1, 0, -.75]], "#3fd05a"); mk([[0, 0, 1.3], [.1, 0, -.75], [.85, .16, -.75]], "#55e070"); mk([[0, 0, 1.3], [-.1, 0, -.75], [0, -.42, -.75]], "#23a03e"); mk([[0, 0, 1.3], [0, -.42, -.75], [.1, 0, -.75]], "#2bb048"); g.scale.setScalar(s);
  const tr = new THREE.Group(), dots = Array.from({ length: 12 }, () => mesh(tr, SP, new THREE.MeshBasicMaterial({ color: "#d9ffe0", transparent: true, opacity: .8 }), [0, 0, 0], [.07, .07, .07], [0, 0, 0], false)), H = new THREE.Group(); H.add(g, tr);
  const at = (f: number) => { const q = p.keys as number[][], n = q.length; if (f <= q[0][0]) return new THREE.Vector3(q[0][1], q[0][2], q[0][3]); if (f >= q[n - 1][0]) return new THREE.Vector3(q[n - 1][1], q[n - 1][2], q[n - 1][3]); const cv = new THREE.CatmullRomCurve3(q.map((v) => new THREE.Vector3(v[1], v[2], v[3]))); let i = 0; while (f >= q[i + 1][0]) i++; return cv.getPoint((i + (f - q[i][0]) / (q[i + 1][0] - q[i][0])) / (n - 1)); };
  return { object: H, update: (f) => { const a = at(f), b = at(f + 1), d = b.clone().sub(a), mv = d.length() > .01; g.position.copy(a); if (p.rot) g.rotation.set(p.rot[0], p.rot[1], p.rot[2]); if (mv) { g.lookAt(b.clone().add(d)); g.rotateZ(Math.sin(f * .3) * .25); } dots.forEach((o, i) => { o.visible = mv; o.position.copy(at(f - 2 - i * 1.4)); o.scale.setScalar(.09 * s * (1 - i / 13)); }); } };
});
vfx.add("helado", (p, seed) => { // ice cream on keys [f,x,y,z,rotZ]; splat: frame it hits the ground
  const g = new THREE.Group(), o = new THREE.Group(), s = p.size ?? 1; mesh(o, new THREE.ConeGeometry(.42, 1.15, 16), M("#e5a354", .8), [0, -.45, 0], [1, 1, 1], [Math.PI, 0, 0]); for (let i = 0; i < 3; i++) mesh(o, SP, M(["#ff8fc0", "#fff3dc", "#8fe0c4"][i], .5), [[-.2, .2, 0][i], [.25, .28, .68][i], 0], [.42, .4, .42]); mesh(o, SP, M("#e8313a", .3), [0, 1.12, 0], [.14, .14, .14]); o.scale.setScalar(s); g.add(o);
  const r = rng(seed), b = Array.from({ length: 12 }, (_, i) => ({ m: mesh(g, SP, M(["#ff8fc0", "#fff3dc", "#8fe0c4"][i % 3], .5), [0, 0, 0], [.2, .1, .2]), a: r() * 6.28, d: .4 + r() * 1.3 }));
  return { object: g, update: (f) => { const k = keyed(p.keys, f), hit = p.splat !== undefined && f >= p.splat; o.position.set(k[1], k[2], k[3]); o.rotation.z = k[4] ?? 0; if (hit) o.scale.set(s * 1.25, s * .62, s * 1.25); for (const q of b) { q.m.visible = hit; const u = hit ? c01((f - p.splat) / 7) : 0; q.m.position.set(k[1] + Math.cos(q.a) * q.d * u * s, .12 + Math.sin(u * 3.14) * .9, k[3] + Math.sin(q.a) * q.d * u * s * .7); q.m.scale.set(.2 * s, .09 * s, .2 * s); } } };
});
vfx.add("bici", (p) => {
  const g = new THREE.Group(), o = new THREE.Group(), c = M(p.color ?? "#ff4d4d", .4), k = M("#2a2d3a", .8), me = M("#cfd6e2", .3, { metalness: .5 }), rod = (a: number[], b: number[], m: THREE.Material, t = .09) => { const A = new THREE.Vector3(...(a as [number, number, number])), B = new THREE.Vector3(...(b as [number, number, number])), q = mesh(o, cyl(t, t, A.distanceTo(B), 10), m, [0, 0, 0]); q.position.copy(A).lerp(B, .5); q.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); };
  for (const x of [-1.15, 1.15]) { mesh(o, new THREE.TorusGeometry(.78, .11, 10, 32), k, [x, .88, 0]); mesh(o, new THREE.TorusGeometry(.66, .04, 8, 32), me, [x, .88, 0]); for (let i = 0; i < 4; i++) mesh(o, BX, me, [x, .88, 0], [.03, 1.3, .03], [0, 0, i * .785], false); }
  rod([-1.15, .88, 0], [-.35, 1.9, 0], c); rod([-1.15, .88, 0], [0, .85, 0], c); rod([0, .85, 0], [-.4, 2.1, 0], c); rod([0, .85, 0], [.85, 1.95, 0], c); rod([-.35, 1.9, 0], [.85, 1.95, 0], c); rod([1.15, .88, 0], [.8, 2.4, 0], c); rod([.8, 2.4, -.5], [.8, 2.4, .5], k, .07); mesh(o, SP, k, [-.45, 2.15, 0], [.42, .13, .24]);
  const bw = M("#ffe03a", .6); for (const q of [-1, 1]) mesh(o, new THREE.ConeGeometry(.26, .5, 14), bw, [.2 + q * .27, 2.15, .15], [1, 1, .5], [0, 0, q * Math.PI / 2]); mesh(o, SP, bw, [.2, 2.15, .2], [.15, .15, .15]); g.add(o); g.position.set(p.pos[0], .02, p.pos[1]); g.rotation.y = p.yaw ?? .35;
  return { object: g, update: (f) => { const u = p.at === undefined ? 1 : c01((f - p.at) / 9); g.visible = u > 0; o.position.y = (1 - smooth(u)) * 5; o.scale.set(1 + .12 * Math.sin(u * 3.14), u < 1 ? 1 : 1 - .1 * Math.exp(-(f - (p.at ?? -99) - 9) * .4), 1); o.scale.multiplyScalar(p.size ?? 1); } };
});
vfx.add("texto", (p) => { // billboard text: question marks, DÍA 1...
  const c = document.createElement("canvas"); c.width = 1024; c.height = 320; const t = c.getContext("2d")!; t.font = "900 230px 'DejaVu Sans', sans-serif"; t.textAlign = "center"; t.textBaseline = "middle"; t.lineJoin = "round"; t.lineWidth = 54; t.strokeStyle = "#14152b"; t.strokeText(p.text, 512, 165, 960); t.fillStyle = p.color ?? "#ffe03a"; t.fillText(p.text, 512, 165, 960);
  const x = new THREE.CanvasTexture(c); x.colorSpace = THREE.SRGBColorSpace; x.anisotropy = 8; const s = p.size ?? 2, m = new THREE.Mesh(new THREE.PlaneGeometry(3.2 * s, s), new THREE.MeshBasicMaterial({ map: x, transparent: true, depthWrite: false, fog: false })); m.renderOrder = 5;
  return { object: m, update: (f, cam) => { const u = p.at === undefined ? 1 : back((f - p.at) / 7), v = f < (p.at ?? -1) || f > (p.off ?? 1e9) ? 0 : u; m.visible = v > 0; m.scale.setScalar(v + 1e-4); m.position.set(p.pos[0], p.pos[1] + Math.sin(f * .14 + p.pos[0]) * .12, p.pos[2]); m.quaternion.copy(cam.quaternion); if (p.tilt) m.rotateZ(p.tilt + Math.sin(f * .16 + p.pos[0]) * .1); } };
});
vfx.add("noche", (p, seed) => { // moon and twinkling stars far behind everything
  const g = new THREE.Group(), r = rng(seed), st = new THREE.MeshBasicMaterial({ color: "#fff6d8", fog: false }), S = Array.from({ length: 70 }, () => ({ m: mesh(g, SP, st, [(r() - .5) * 150, 18 + r() * 75, -110], [1, 1, 1], [0, 0, 0], false), o: r() * 9, k: .16 + r() * .32 }));
  const q = p.moon ?? [16, 44]; mesh(g, SP, new THREE.MeshBasicMaterial({ color: "#fff3c4", fog: false }), [q[0], q[1], -108], [6, 6, 1], [0, 0, 0], false); mesh(g, SP, new THREE.MeshBasicMaterial({ color: p.sky ?? "#1c2360", fog: false }), [q[0] + 2.6, q[1] + 1.3, -106.5], [5, 5, .5], [0, 0, 0], false);
  return { object: g, update: (f) => { for (const o of S) o.m.scale.setScalar(o.k * (.7 + .4 * Math.sin(f * .12 + o.o))); } };
});
vfx.add("cosas", (p) => { // small round props: [{ s: sphere|box|cyl, pos, size, color, rot, glow }]
  const g = new THREE.Group(); for (const q of p.items as any[]) mesh(g, q.s === "box" ? BX : q.s === "cyl" ? cyl(1, 1, 1) : SP, M(q.color, .85, q.glow ? { emissive: q.color, emissiveIntensity: q.glow } : {}), q.pos, q.size, q.rot ?? [0, 0, 0]); return { object: g, update: () => {} };
});

vfx.add("colinas", (p) => { // rolling hills and round trees on the horizon
  const g = new THREE.Group(), r = rng(p.seed ?? 9), c = p.colors ?? ["#5cc04f", "#74d062", "#4bab4a"];
  mesh(g, BX, M(p.ground ?? "#6fcf5a", 1), [0, .04, p.z0 ?? -20], [400, .1, 160]);
  for (let i = 0; i < 16; i++) { const x = (i - 7.5) * 15 + r() * 8, z = -62 - r() * 26, w = 14 + r() * 12; mesh(g, SP, M(c[i % 3], 1), [x, -3, z], [w, 9 + r() * 7, 9], [0, 0, 0], false); }
  for (let i = 0; i < 26; i++) { const sd = i % 2 ? 1 : -1, x = sd * ((p.clear ?? 9) + r() * 26), z = -14 - r() * 34, h = 2 + r() * 1.6; mesh(g, cyl(.28, .36, h, 8), M("#8a5a3a", 1), [x, h / 2, z]); mesh(g, SP, M(c[(i + 1) % 3], 1), [x, h + 1.2, z], [1.9, 1.8, 1.9]); mesh(g, SP, M(c[(i + 2) % 3], 1), [x + .9, h + .5, z + .4], [1.2, 1.1, 1.2]); }
  return { object: g, update: () => {} };
});
