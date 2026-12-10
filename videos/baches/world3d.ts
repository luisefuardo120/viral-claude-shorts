// World of "¿Por qué los baches siempre vuelven?" (3D cutaway street + the channel's 2D Toon worker).
// The street is a block of land cut open at the front (z = 0); the cut passes right through the pothole, so its layers
// (asphalt, stone base, soil) show in section. Prefix bh. Sources: fuentes.md. Plan: plan.md.

const BH = { sky: '#5bb8f5', asphalt: '#26272c', patch: '#141418', base: '#9a9384', soil: '#8a5a32', soilD: '#6b4423', walk: '#d9d6cf', curb: '#bdb8ae',
  wet: '#1f4d86', mud: '#5a3a1c', void: '#120c08', water: '#3aa6ff', key: '#b6f23c', red: '#ff4b4b', yellow: '#ffd23f', clean: '#c9c3b2' };
const BH_X = 8, BH_Z = 9, BH_A = 0.3, BH_B = 0.8, BH_H = 4;   // half width, depth, asphalt and base thickness, block height
const BH_PH = 0.9, BH_PZ = 1.6;                              // pothole: half width (x) and depth back from the cut (z)
const BH_WALK = 6.4;                                         // the sidewalk starts at z = -BH_WALK
const BH_DRAIN: Vec3 = [3.5, 0.01, -BH_WALK + 0.35];
const BH_WORKER: Toon.Outfit = { jacket: '#ff8a1f', pants: '#2f5fb5', boots: '#3a2a1e', hat: 'cap', cap: '#1f5fd6' };

// ---------- materials ----------
const bhAsphaltMat = (fresh = false) => p3Shader(new THREE.MeshStandardMaterial({ roughness: fresh ? 0.55 : 0.92 }), fresh ? 'bh-asph-new' : 'bh-asph', { bump: 0.02, color: `
  vec3 v = p3V(p3World.xz * 9.0 + p3World.y * 5.0); float n = p3F(p3World.xz * 1.3);
  diffuseColor.rgb = vec3(${fresh ? '0.035, 0.036, 0.042' : '0.085, 0.09, 0.1'}) * (0.8 + v.z * 0.35 + n * 0.2); p3Ht = 1.0 - v.x;` });
const bhGravelMat = (clean = false) => p3Shader(new THREE.MeshStandardMaterial({ roughness: 0.95 }), clean ? 'bh-grav-new' : 'bh-grav', { bump: 0.05, color: `
  vec3 v = p3V(p3World.xy * 7.0 + p3World.zz * 3.0);
  vec3 a = vec3(${clean ? '0.42, 0.40, 0.34' : '0.26, 0.24, 0.2'}), b = vec3(${clean ? '0.7, 0.68, 0.6' : '0.48, 0.45, 0.38'});
  diffuseColor.rgb = mix(a, b, v.z) * (0.55 + 0.5 * smoothstep(0.02, 0.2, v.x)); p3Ht = smoothstep(0.0, 0.25, v.x);` });
const bhSoilMat = () => p3Shader(new THREE.MeshStandardMaterial({ roughness: 0.95 }), 'bh-soil', { color: `
  float n = p3F(p3World.xy * 2.5), f = p3N(p3World.xy * 14.0), band = step(0.5, fract(p3World.y * 0.9 + n * 0.3));
  diffuseColor.rgb = mix(vec3(0.24, 0.12, 0.05), vec3(0.33, 0.17, 0.07), band * 0.6 + n * 0.4) * (0.85 + f * 0.2);` });

// ---------- the street block, cut open at the front ----------
const bhStreet = () => {
  const g = p3Group(), asph = bhAsphaltMat(), grav = bhGravelMat(), soil = bhSoilMat(), dark = dioSmooth('#4a3018', 0.95);
  const box = (m: THREE.Material | THREE.Material[], x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); b.receiveShadow = true; g.add(b); return b; };
  // soil and base under the whole street
  box([dark, dark, dark, dark, soil, dark], -BH_X, BH_X, -BH_H, -BH_A - BH_B, -BH_Z, 0);
  box([dark, dark, grav, dark, grav, dark], -BH_X, BH_X, -BH_A - BH_B, -BH_A, -BH_Z, 0);
  // asphalt around the pothole (left, right, behind it)
  box(asph, -BH_X, -BH_PH, -BH_A, 0, -BH_WALK, 0); box(asph, BH_PH, BH_X, -BH_A, 0, -BH_WALK, 0); box(asph, -BH_PH, BH_PH, -BH_A, 0, -BH_WALK, -BH_PZ);
  // the floor of the open hole (the top of the base, with loose stones)
  const floor = p3Mesh(p3Box(BH_PH * 2 - 0.02, 0.02, BH_PZ - 0.02), grav, { p: [0, -BH_A + 0.01, -BH_PZ / 2] }); g.add(floor);
  // lane dashes and the edge line
  for (let x = -BH_X + 0.6; x < BH_X; x += 2.4) g.add(p3Mesh(p3Box(1.2, 0.01, 0.14), dioSmooth('#f2efe6', 0.7), { p: [x, 0.006, -3.4] }));
  g.add(p3Mesh(p3Box(BH_X * 2, 0.01, 0.12), dioSmooth('#f2efe6', 0.7), { p: [0, 0.006, -BH_WALK + 0.3] }));
  // sidewalk, curb and the drain grate at the curb
  box(dioSmooth(BH.walk, 0.85), -BH_X, BH_X, -BH_A, 0.18, -BH_Z, -BH_WALK - 0.18);
  box(dioSmooth(BH.curb, 0.8), -BH_X, BH_X, -BH_A, 0.2, -BH_WALK - 0.18, -BH_WALK);
  for (let x = -BH_X + 1; x < BH_X; x += 1.6) g.add(p3Mesh(p3Box(0.02, 0.005, BH_Z - BH_WALK - 0.2), dioSmooth('#c8c4bb', 0.8), { p: [x, 0.185, -(BH_Z + BH_WALK) / 2] }));
  const grate = p3Group(p3Mesh(p3Box(0.9, 0.02, 0.55), dioSmooth('#3b3f46', 0.5, 0.4)));
  for (let i = -3; i <= 3; i++) grate.add(p3Mesh(p3Box(0.05, 0.025, 0.5), dioSmooth('#15171b', 0.6), { p: [i * 0.11, 0.005, 0] }));
  grate.position.set(...BH_DRAIN); g.add(grate);
  return Object.assign(g, { floor });
};

// the backdrop: houses on the far side of the sidewalk, trees, lamp posts, clouds, sun
const bhBackdrop = (w: World) => {
  for (const h of [dioHouse([-4.5, 0.18, -11.5], 0, 1.4), dioHouse([1.5, 0.18, -12], 0.1, 1.2), dioHouse([6.8, 0.18, -11.3], -0.15, 1.35)]) w.add(h);
  for (const [x, z, s, c] of [[-7.2, -8.2, 1.2, '#4caf3e'], [-1.4, -8.4, 1.0, '#5cc24a'], [4.6, -8.3, 1.1, '#3f9a36']] as const) w.add(dioTree([x, 0.18, z], s, c));
  for (const x of [-3.8, 6.4]) { w.add(p3Mesh(p3Cyl(0.06, 0.08, 3.4, 10), dioSmooth('#4a5260', 0.5, 0.3), { p: [x, 1.88, -7.0] }));
    w.add(p3Mesh(p3Box(0.7, 0.12, 0.25), dioSmooth('#4a5260', 0.5, 0.3), { p: [x + 0.3, 3.55, -7.0] })); }
  [[-7, 9, -18, 1.8], [6, 10.5, -20, 2.1], [0, 12, -24, 1.6]].forEach(([x, y, z, s]) => w.add(dioCloud([x, y, z], s)));
  const sun = w.add(dioSun()); sun.position.set(9, 11, -22); sun.scale.setScalar(0.7);
  const far = w.add(p3Mesh(new THREE.PlaneGeometry(90, 6), dioSmooth('#7cc46a', 0.95), { p: [0, -0.02, -16], r: [-Math.PI / 2, 0, 0] })); far.receiveShadow = true;
};

// ---------- the base under the pothole: wet, mud, the void that pumping leaves, the clean stone of the fix ----------
const bhBaseState = () => {
  const g = p3Group(), y0 = -BH_A, y1 = -BH_A - BH_B, W = 5.4;
  const face = (c: string, w: number, h: number, x: number, y: number, z: number, o = 0) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o, depthWrite: false })); m.position.set(x, y, z); m.renderOrder = 3; g.add(m); return m; };
  const wet = face(BH.wet, W, BH_B, 0, (y0 + y1) / 2, 0.004);
  // the mud: a lumpy shape painted on the cut, darker and glossy
  const mudTex = p3Paint(512, 128, (c) => { c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(0, 128);
    for (let x = 0; x <= 512; x += 8) c.lineTo(x, 14 + Math.sin(x * 0.05) * 8 + Math.sin(x * 0.17) * 4); c.lineTo(512, 128); c.fill();
    c.fillStyle = 'rgba(0,0,0,0.25)'; for (let i = 0; i < 60; i++) { c.beginPath(); c.arc((i * 89) % 512, 30 + ((i * 41) % 90), 3 + (i % 4), 0, 6.3); c.fill(); } });
  const mud = face(BH.mud, W - 0.6, BH_B - 0.08, 0, (y0 + y1) / 2 - 0.04, 0.006); (mud.material as THREE.MeshBasicMaterial).alphaMap = null; (mud.material as THREE.MeshBasicMaterial).map = mudTex;
  const gloss = face('#ffffff', W - 1.4, 0.03, 0, y0 - 0.14, 0.007);
  // the void right under the patch (grows down from the asphalt) and the stones that fill it in the fix
  const voidM = face(BH.void, BH_PH * 2 - 0.1, 1, 0, y0, 0.008, 1);
  const clean = new THREE.Mesh(new THREE.PlaneGeometry(BH_PH * 2 + 1.6, BH_B), bhGravelMat(true)); clean.position.set(0, (y0 + y1) / 2, 0.009); clean.renderOrder = 4; g.add(clean);
  // fines: little grains of mud that travel up to the cracks with each squirt
  const R = p3Rnd(11), grains = p3Swarm(36, new THREE.SphereGeometry(0.035, 6, 4), new THREE.MeshBasicMaterial({ color: '#8a5a2a' })); grains.renderOrder = 6; g.add(grains);
  const GP = Array.from({ length: 36 }, () => ({ x: (R() - 0.5) * 2.4, y: y1 + R() * BH_B * 0.8, ph: R() }));
  const pose = (t: number, o: { wet?: number; mud?: number; hollow?: number; clean?: number; pump?: number }) => {
    const m = p3Clamp(o.mud ?? 0); (wet.material as THREE.MeshBasicMaterial).opacity = 0.5 * p3Clamp(o.wet ?? 0) * (1 - m); (mud.material as THREE.MeshBasicMaterial).opacity = 0.88 * m; mud.scale.y = Math.max(0.001, 0.4 + 0.6 * m); mud.position.y = y1 + (BH_B - 0.08) * mud.scale.y / 2 + 0.02;
    (gloss.material as THREE.MeshBasicMaterial).opacity = 0.35 * m * (0.6 + 0.4 * Math.sin(t * 3));
    const h = 0.5 * p3Clamp(o.hollow ?? 0); voidM.visible = h > 0.005; voidM.scale.y = Math.max(0.001, h); voidM.position.y = y0 - h / 2;
    clean.visible = (o.clean ?? 0) > 0.01; clean.scale.y = Math.max(0.001, p3Clamp(o.clean ?? 0)); clean.position.y = y1 + BH_B * clean.scale.y / 2;
    const p = p3Clamp(o.pump ?? 0);
    GP.forEach((q, i) => { if (p < 0.02) { grains.hide(i); return; } const u = (t * 0.9 + q.ph) % 1, tx = q.x < 0 ? -BH_PH : BH_PH;
      grains.put(i, p3Lerp(q.x, tx, u), p3Lerp(q.y, y0 + 0.05, u * u), 0.012, p); }); grains.done(); };
  pose(0, {}); return Object.assign(g, { pose });
};

// ---------- the patch: fresh asphalt in the hole; it bends, cracks and breaks into chunks ----------
const bhPatch = () => {
  const g = p3Group(), mat = bhAsphaltMat(true), NX = 3, NZ = 2, cw = (BH_PH * 2) / NX, cd = BH_PZ / NZ, chunks: THREE.Mesh[] = [];
  for (let i = 0; i < NX; i++) for (let j = 0; j < NZ; j++) { const c = new THREE.Mesh(new THREE.BoxGeometry(cw - 0.004, BH_A, cd - 0.004), mat);
    c.castShadow = c.receiveShadow = true; c.userData.home = [-BH_PH + cw * (i + 0.5), -BH_A / 2, -cd * (j + 0.5)]; c.userData.k = i + j * NX; g.add(c); chunks.push(c); }
  // cracks: thin dark lines on the top (a spider web from the edges), shown as they grow
  const cracks: THREE.Mesh[] = [], R = p3Rnd(21);
  for (let k = 0; k < 14; k++) { const x = (R() - 0.5) * BH_PH * 1.8, z = -R() * BH_PZ * 0.95, l = 0.25 + R() * 0.5;
    const c = p3Mesh(p3Box(l, 0.012, 0.025), dioSmooth('#050506', 0.9), { p: [x, 0.004, z], r: [0, R() * 3, 0] }); g.add(c); cracks.push(c); }
  // the two edge cracks where the patch meets the old road (the water gets in there)
  for (const s of [-1, 1]) { const c = p3Mesh(p3Box(0.03, 0.013, BH_PZ), dioSmooth('#050506', 0.9), { p: [s * BH_PH, 0.004, -BH_PZ / 2] }); g.add(c); cracks.push(c); }
  // o.on: the patch is there; bend: dip under a wheel (0..1); crack 0..1; broken 0..1 (chunks fall into the hole)
  const pose = (o: { on?: number; bend?: number; crack?: number; broken?: number; drop?: number }) => {
    const on = p3Clamp(o.on ?? 0); g.visible = on > 0.01; const b = p3Clamp(o.broken ?? 0), dip = 0.1 * (o.bend ?? 0);
    chunks.forEach((c) => { const [x, y, z] = c.userData.home as number[], k = c.userData.k as number, f = p3Clamp(b * 1.6 - (k % 3) * 0.2);
      const centre = 1 - Math.abs(x) / BH_PH;
      c.position.set(x, y - dip * (0.4 + 0.6 * centre) - f * ((o.drop ?? 0.45) + 0.1 * (k % 2)) + (1 - on) * 0.6, z); c.rotation.set(f * (k % 2 ? 0.5 : -0.4), 0, f * (x < 0 ? -0.35 : 0.35)); c.scale.y = Math.max(0.001, on); });
    const cr = p3Clamp(o.crack ?? 0); cracks.forEach((c, i) => { const edge = i >= 14; c.visible = on > 0.5 && (edge ? cr > 0.02 || (o.bend ?? 0) > 0 : i / 14 < cr) && b < 0.3; c.position.y = 0.004 - dip * 0.7; }); };
  pose({}); return Object.assign(g, { pose });
};

// ---------- water: rain, drops seeping through the cracks into the base (in the cut), the puddle at the clogged drain ----------
const bhWater = () => {
  const g = p3Group(), R = p3Rnd(31), N = 260, drop = new THREE.CylinderGeometry(0.012, 0.012, 0.35, 4);
  const rain = p3Swarm(N, drop, new THREE.MeshBasicMaterial({ color: '#cfe8ff', transparent: true, opacity: 0.7 })); g.add(rain);
  const RP = Array.from({ length: N }, () => ({ x: (R() - 0.5) * 16, z: -R() * 9.5 + 0.8, ph: R(), sp: 0.8 + R() * 0.4 }));
  const seep = p3Swarm(40, new THREE.SphereGeometry(0.045, 8, 6), new THREE.MeshBasicMaterial({ color: '#7fd0ff' })); seep.renderOrder = 7; g.add(seep);
  const SP = Array.from({ length: 40 }, () => ({ s: R() < 0.5 ? -1 : 1, ph: R(), dx: (R() - 0.5) * 1.6 }));
  // the puddle round the drain, the leaves that clog it, and a swirl when it drains
  const puddle = p3Mesh(new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ color: BH.water, transparent: true, opacity: 0.7, roughness: 0.08, depthWrite: false }), { p: [BH_DRAIN[0], 0.02, BH_DRAIN[2] + 0.7], r: [-Math.PI / 2, 0, 0] });
  puddle.renderOrder = 2; g.add(puddle);
  const leaves = p3Group(); for (let i = 0; i < 9; i++) leaves.add(p3Mesh(new THREE.SphereGeometry(0.11, 8, 4), dioSmooth(['#d9822b', '#b5651d', '#e0b040'][i % 3], 0.8), { p: [BH_DRAIN[0] + (R() - 0.5) * 0.8, 0.04, BH_DRAIN[2] + (R() - 0.5) * 0.45], s: [1.3, 0.25, 0.8], r: [0, R() * 3, 0] }));
  g.add(leaves);
  const swirl = p3Swarm(24, new THREE.SphereGeometry(0.04, 6, 4), new THREE.MeshBasicMaterial({ color: '#e6f6ff' })); g.add(swirl);
  const pose = (t: number, o: { rain?: number; seep?: number; puddle?: number; clog?: number; drain?: number }) => {
    const r = p3Clamp(o.rain ?? 0);
    RP.forEach((p, i) => { if (i / N >= r) { rain.hide(i); return; } const u = (t * 1.6 * p.sp + p.ph) % 1; rain.put(i, p.x, 8 - u * 8, p.z, 1, 1, 1, 0.12, 0, 0); }); rain.done();
    const s = p3Clamp(o.seep ?? 0);
    SP.forEach((p, i) => { if (i / 40 >= s) { seep.hide(i); return; } const u = (t * 0.55 + p.ph) % 1, y = p3Lerp(0.0, -BH_A - BH_B * 0.85, u), x = p.s * BH_PH + p.dx * Math.max(0, u - 0.35);
      seep.put(i, x, y, 0.03, u < 0.95 ? 1 : 0.001); }); seep.done();
    const pu = p3Clamp(o.puddle ?? 0); puddle.visible = pu > 0.01; puddle.scale.set(1.4 * pu, 0.9 * pu, 1);
    leaves.visible = (o.clog ?? 0) > 0.5; leaves.position.y = (o.clog ?? 0) > 0.5 ? 0 : 0.5;
    const d = p3Clamp(o.drain ?? 0);
    for (let i = 0; i < 24; i++) { if (d < 0.02 || d > 0.98) { swirl.hide(i); continue; } const a = t * 5 + i * 0.6, rr = 0.9 * (1 - ((t * 0.7 + i / 24) % 1)); swirl.put(i, BH_DRAIN[0] + Math.cos(a) * rr, 0.04, BH_DRAIN[2] + 0.35 + Math.sin(a) * rr * 0.6, 1); }
    swirl.done(); };
  pose(0, {}); return Object.assign(g, { pose });
};

// ---------- the squirt: muddy water jumping out of the edge cracks when a wheel presses ----------
const bhJet = () => { const R = p3Rnd(41), N = 70, sw = p3Swarm(N, new THREE.SphereGeometry(0.05, 6, 4), new THREE.MeshStandardMaterial({ color: '#7a5230', roughness: 0.3 }));
  const P = Array.from({ length: N }, () => ({ s: R() < 0.5 ? -1 : 1, z: -0.1 - R() * 1.3, ph: R(), vx: (R() - 0.5) * 0.8, vy: 2.2 + R() * 1.4 }));
  return Object.assign(sw, { pose: (t: number, on: number) => { P.forEach((p, i) => { if (on < 0.02) { sw.hide(i); return; } const u = (t * 1.8 + p.ph) % 1, tt = u * 0.9;
      sw.put(i, p.s * BH_PH + p.s * 0.15 * u + p.vx * tt, 0.05 + p.vy * tt - 4.9 * tt * tt * 0.9, p.z, on * (1 - u * 0.5)); }); sw.done(); } }); };

// ---------- vehicles (original and generic: no brands) ----------
const bhWheel = () => p3Group(p3Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.36, 24), dioSmooth('#1d1f24', 0.85), { r: [Math.PI / 2, 0, 0] }), p3Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.38, 16), dioSmooth('#c9ced4', 0.35, 0.5), { r: [Math.PI / 2, 0, 0] }));
const bhTruck = () => {
  const g = p3Group(), wheels: THREE.Group[] = [];
  g.add(p3Mesh(new THREE.RoundedBoxGeometry(2.0, 2.0, 2.2, 3, 0.18), dioSmooth('#ff8a1f', 0.45), { p: [2.6, 1.55, 0] }));   // cab (nose at +x)
  g.add(p3Mesh(p3Box(0.08, 0.8, 1.9), dioSmooth('#1b2433', 0.2), { p: [3.62, 1.95, 0] }));                                   // windscreen
  for (const s of [1, -1]) g.add(p3Mesh(p3Box(0.9, 0.7, 0.06), dioSmooth('#1b2433', 0.2), { p: [2.7, 1.95, s * 1.11] }));
  g.add(p3Mesh(new THREE.RoundedBoxGeometry(4.6, 2.6, 2.3, 3, 0.1), dioSmooth('#f5f6f8', 0.55), { p: [-0.9, 1.85, 0] }));   // box
  g.add(p3Mesh(p3Box(4.6, 0.18, 2.32), dioSmooth('#1f5fd6', 0.45), { p: [-0.9, 1.0, 0] }));
  g.add(p3Mesh(p3Box(7.0, 0.3, 1.6), dioSmooth('#3a3f46', 0.6), { p: [0.3, 0.6, 0] }));                                     // chassis
  for (const x of [2.7, -1.6, -2.7]) for (const s of [1, -1]) { const wh = bhWheel(); wh.position.set(x, 0.48, s * 0.95); g.add(wh); wheels.push(wh); }
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  return Object.assign(g, { pose: (x: number, z = -0.95) => { g.position.set(x, 0, z); wheels.forEach((wh) => (wh.rotation.z = -x / 0.48)); } });
};
const bhCar = (c: string) => { const g = p3Group(), wheels: THREE.Group[] = [];
  g.add(p3Mesh(new THREE.RoundedBoxGeometry(3.4, 0.8, 1.7, 3, 0.2), dioSmooth(c, 0.35), { p: [0, 0.75, 0] }));
  g.add(p3Mesh(new THREE.RoundedBoxGeometry(1.9, 0.7, 1.5, 3, 0.2), dioSmooth(c, 0.35), { p: [-0.2, 1.4, 0] }));
  g.add(p3Mesh(p3Box(1.7, 0.5, 1.52), dioSmooth('#1b2433', 0.2), { p: [-0.2, 1.42, 0] }));
  for (const x of [1.1, -1.1]) for (const s of [1, -1]) { const wh = bhWheel(); wh.scale.setScalar(0.75); wh.position.set(x, 0.36, s * 0.75); g.add(wh); wheels.push(wh); }
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh) o.castShadow = true; });
  return Object.assign(g, { pose: (x: number, z: number, dir = 1) => { g.position.set(x, 0, z); g.rotation.y = dir > 0 ? 0 : Math.PI; wheels.forEach((wh) => (wh.rotation.z = -x / 0.36 * dir)); } }); };

// ---------- the worker's tools ----------
const bhShovel = () => p3Group(p3Mesh(p3Cyl(0.025, 0.025, 1.1, 8), dioSmooth('#8a5a3b', 0.7), { p: [0, 0.55, 0] }), p3Mesh(new THREE.RoundedBoxGeometry(0.26, 0.32, 0.03, 2, 0.02), dioSmooth('#9aa3b0', 0.4, 0.5), { p: [0, -0.1, 0] }));
const bhTamper = () => p3Group(p3Mesh(p3Cyl(0.025, 0.025, 1.2, 8), dioSmooth('#8a5a3b', 0.7), { p: [0, 0.6, 0] }), p3Mesh(p3Box(0.34, 0.05, 0.34), dioSmooth('#5d6670', 0.4, 0.5), { p: [0, 0, 0] }));
// a hot pile of fresh asphalt (steaming) that the worker shovels into the hole
const bhHotPile = () => { const g = p3Group(p3Mesh(new THREE.IcosahedronGeometry(0.5, 1), bhAsphaltMat(true), { s: [1.2, 0.55, 1] }));
  const R = p3Rnd(51), steam = p3Swarm(14, new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.45, depthWrite: false })); g.add(steam);
  const P = Array.from({ length: 14 }, () => [R(), (R() - 0.5) * 0.7, (R() - 0.5) * 0.5]);
  return Object.assign(g, { pose: (t: number) => { P.forEach(([ph, x, z], i) => { const u = (t * 0.6 + ph) % 1; steam.put(i, x + Math.sin(u * 6 + i) * 0.08, 0.25 + u * 1.2, z, 0.6 + u); }); steam.done(); } }); };

// ---------- the whole set ----------
const bhSet = (w: World) => { dioLights(w); bhBackdrop(w);
  const street = w.add(bhStreet()), base = w.add(bhBaseState()), patch = w.add(bhPatch()), water = w.add(bhWater()), jet = w.add(bhJet());
  const truck = w.add(bhTruck()), carA = w.add(bhCar('#2f6fe0')), carB = w.add(bhCar('#e8483a'));
  const worker = w.add(dioToon(BH_WORKER, 1.75, 6)), shovel = w.add(bhShovel()), tamper = w.add(bhTamper()), pile = w.add(bhHotPile());
  truck.pose(-30); carA.pose(-30, -2.2); carB.pose(-30, -4.6);
  return { street, base, patch, water, jet, truck, carA, carB, worker, shovel, tamper, pile }; };
type BhSet = ReturnType<typeof bhSet>;
// everything the story changes, in one call (what is not given goes back to its rest state)
interface BhState { patch?: number; bend?: number; crack?: number; broken?: number; drop?: number; wet?: number; mud?: number; hollow?: number; clean?: number; pump?: number;
  rain?: number; seep?: number; puddle?: number; clog?: number; drain?: number; jet?: number; truck?: number; pile?: boolean }
const bhPose = (S: BhSet, t: number, o: BhState) => {
  S.patch.pose({ on: o.patch ?? 0, bend: o.bend, crack: o.crack, broken: o.broken, drop: o.drop });
  S.base.pose(t, { wet: o.wet, mud: o.mud, hollow: o.hollow, clean: o.clean, pump: o.pump });
  S.water.pose(t, { rain: o.rain, seep: o.seep, puddle: o.puddle, clog: o.clog ?? 1, drain: o.drain }); S.jet.pose(t, o.jet ?? 0);
  S.truck.pose(o.truck ?? -30); S.pile.visible = !!o.pile; if (o.pile) { S.pile.position.set(-2.1, 0, -0.9); S.pile.pose(t); } };
// the worker at a spot with a pose; tool 'shovel' | 'tamper' | null
const bhWorker = (S: BhSet, w: World, t: number, at: Vec3, opts: Toon.FrontOpts, tool: 'shovel' | 'tamper' | null = null) => {
  S.worker.visible = true; S.worker.position.set(...at); S.worker.pose(w.camera, opts); S.shovel.visible = tool === 'shovel'; S.tamper.visible = tool === 'tamper';
  if (tool === 'shovel') { const d = Math.sin(t * 6); S.shovel.position.set(at[0] + 0.38, at[1] + 0.35 + 0.15 * d, at[2] + 0.15); S.shovel.rotation.z = -0.5 + 0.35 * d; }
  if (tool === 'tamper') { const d = Math.abs(Math.sin(t * 7)); S.tamper.position.set(at[0] + 0.45, at[1] + 0.05 + 0.25 * d, at[2] + 0.2); } };
const bhNoWorker = (S: BhSet) => { S.worker.visible = S.shovel.visible = S.tamper.visible = false; };
// cameras: the cutaway from three-quarters (the main shot), the section up close, the drain, wide for the truck
const bhCut = (w: World, u: number, x = 0, d = 10.5, y = 0) => w.look([x + 1.8 - u * 0.8, y + 4.2, d - u * 0.9], [x, y - 0.7, -1.8], 36);
const bhSection = (w: World, u: number, x = 0) => w.look([x + 0.8 - u * 0.4, 0.9, 7.2 - u * 0.6], [x, -0.6, -0.6], 36);
const bhDrainCam = (w: World, u: number) => w.look([BH_DRAIN[0] + 2.4 - u * 0.5, 2.4, BH_DRAIN[2] + 5.0], [BH_DRAIN[0] - 0.4, 0, BH_DRAIN[2] + 0.6], 36);
const bhWide = (w: World, u: number) => w.look([8 - u * 1.5, 5.5, 15], [-1.2, 0.9, -1.6], 38);
// captions word by word (fix: what the transcription misheard)
const BH_FIX: Record<number, string> = { 0: '¿Por qué', 7: 'sitio?', 24: 'aplastan', 25: 'bien', 152: 'va', 153: 'abajo:' };
const bhLab = (w: World, text: string, color: string, p: Vec3, h = 0.042, arrow = false) => { const l = w.add(dioLabel(text, color, h, arrow)); l.position.set(...p); l.pose(0); return l; };
const bhPop = (t: number, k: number) => (t < k ? 0.001 : Math.max(0.001, p3Spring(t, k, 260, 16)));

defineVisuals({
  // every state of the street, one per second
  'test-street': {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX);
      const ST: BhState[] = [{}, { patch: 1 }, { patch: 1, rain: 1, seep: 1, puddle: 1 }, { patch: 1, wet: 1, seep: 0.6, puddle: 1 }, { patch: 1, mud: 1, puddle: 1 },
        { patch: 1, mud: 1, bend: 1, jet: 1, pump: 1, truck: 0.4, puddle: 1 }, { patch: 1, mud: 1, hollow: 1, crack: 1, puddle: 1 }, { patch: 1, mud: 1, hollow: 1, broken: 1, puddle: 1 },
        { clean: 1, drain: 0.5, puddle: 0.4, clog: 0 }, { patch: 1, clean: 1, clog: 0 }];
      return (t) => { const lt = t - w.s.t0, i = Math.min(ST.length - 1, Math.floor(lt)); bhPose(S, t, ST[i]);
        if (i === 1) bhWorker(S, w, t, [-1.7, 0, -0.7], { expr: 'smile', mode: 'stand' }, 'tamper'); else if (i === 8) bhWorker(S, w, t, [-1.7, 0, -0.7], { expr: 'stern', mode: 'stand' }, 'shovel'); else bhNoWorker(S);
        if (i >= 3 && i <= 7) bhSection(w, 0.5); else bhCut(w, 0.5); cap(t); }; },
  },
  'test-cams': {
    bg: BH.sky,
    build(w) { const S = bhSet(w);
      return (t) => { const lt = t - w.s.t0; bhPose(S, t, { patch: 1, puddle: 1, rain: lt < 1 ? 1 : 0, truck: lt >= 2 ? -6 + (lt - 2) * 6 : -30 }); bhNoWorker(S);
        S.carA.pose(lt >= 1 && lt < 2 ? -3 + (lt - 1) * 3 : -30, -4.6);
        if (lt < 1) bhDrainCam(w, lt); else if (lt < 2) bhCut(w, 0.2, 0, 11); else bhWide(w, lt - 2); }; },
  },
});
