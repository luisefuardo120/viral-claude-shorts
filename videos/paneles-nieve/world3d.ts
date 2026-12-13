// World of "paneles-nieve": a snowy street with two houses (matte low-poly 3D) and a dark lab for the cutaway and the
// analogies. Every piece is posed from explicit values (no clocks), so the scenes and the world test drive the same code.
const PN: any = {};
const PN_A = Math.atan2(2, 2.8);                // roof pitch (~35°)
const PN_RIDGE = 5.1;                           // height of the roof frame's origin
const PN_C = {
  wall: '#f3e3c8', roof: '#9a4b3a', wall2: '#bcd6ea', roof2: '#5b6474', trim: '#ffffff', door: '#7a4a2e',
  snow: '#f7fbff', metal: '#9aa3b0', car: '#e5484d', car2: '#3d7be0', glass: '#26324a', tire: '#22252c',
  skin: '#f0c19a', skin2: '#e3a77e', day: '#8ec9f0', winter: '#c5d5e4', night: '#0f1a33', lab: '#1b2740',
};
const PN_HEAT = { value: 0 };                   // panels' warm glow (0..1), shared by the hero's panels

// ---------- small helpers
const pnJ = (p: Vec3 = [0, 0, 0]) => { const g = new THREE.Group(); g.position.set(...p); return g; };
const pnCol = (a: string, b: string, u: number) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), p3Clamp(u)).getHexString();

// ---------- solar panel: dark glass with a cell grid (textured) — glow from PN_HEAT
const pnPanelMat = (heat: { value: number }) => p3Shader(new THREE.MeshStandardMaterial({ roughness: 0.22, metalness: 0.35 }), 'pn-panel', {
  uniforms: { uHeat: heat }, glow: true, color: `
    vec2 g = fract(p3Uv * vec2(6.0, 10.0)); float line = step(0.9, max(g.x, g.y));
    diffuseColor.rgb = mix(vec3(0.05, 0.11, 0.3), vec3(0.72, 0.78, 0.86), line);
    p3Glow = uHeat * vec3(1.0, 0.42, 0.08) * (0.55 - 0.3 * line);` });
const pnPanels = (heat: { value: number }) => {
  const mat = pnPanelMat(heat), list: THREE.Object3D[] = [];
  const g = p3Group();
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
    const p = p3Group(p3Mesh(p3Box(1.6, 0.06, 0.92), mat), p3Mesh(p3Box(1.66, 0.04, 0.98), PN_C.metal, { p: [0, -0.04, 0] }));
    p.position.set(-2.7 + c * 1.8, 0.14, 0.55 + r * 1.0); g.add(p); list.push(p);
  }
  // drop(t, t0, gap): each panel falls 4 m onto the roof with a bounce. -1 hides them all.
  return Object.assign(g, { drop(t: number, t0: number, gap = 0.12) {
    list.forEach((p, k) => { const u = t0 < 0 ? 0 : p3Spring(t, t0 + k * gap, 190, 16); p.visible = u > 0.001; p.position.y = 0.14 + 4 * (1 - u); });
  } });
};

// ---------- house with its front roof frame (roof: tilted with the slope; +z goes down the slope)
const pnHouse = (wall: string, roof: string) => {
  const g = p3Group(p3Mesh(p3Box(8, 3, 5), wall, { p: [0, 1.5, 0] }));
  const tri = p3Extruded([[-2.5, 3], [2.5, 3], [0, 5]], 0.1);
  for (const s of [1, -1]) g.add(p3Mesh(tri, wall, { p: [s * 3.95, 0, 0], r: [0, Math.PI / 2, 0] }));
  const front = pnJ([0, PN_RIDGE, 0]); front.rotation.x = PN_A;
  front.add(p3Mesh(p3Box(8.6, 0.16, 3.6), roof, { p: [0, 0, 1.8] }));
  const back = pnJ([0, PN_RIDGE, 0]); back.rotation.x = -PN_A;
  back.add(p3Mesh(p3Box(8.6, 0.16, 3.6), roof, { p: [0, 0, -1.8] }));
  g.add(front, back, p3Mesh(p3Box(0.7, 1.4, 0.7), roof, { p: [2.6, 5.2, -1.2] }));
  g.add(p3Mesh(p3Box(1.0, 2.0, 0.08), PN_C.door, { p: [-2.2, 1.0, 2.52] }));
  const winMat = p3Mat('#9fc3e3', 0.1);
  for (const x of [0.6, 2.6]) g.add(p3Mesh(p3Box(1.3, 1.1, 0.06), PN_C.trim, { p: [x, 1.7, 2.52] }), p3Mesh(p3Box(1.1, 0.9, 0.08), winMat, { p: [x, 1.7, 2.53] }));
  const yellow = new THREE.Color('#ffd36b'), blue = new THREE.Color('#9fc3e3');
  // roof snow on the back slope and the ridge (just for looks when it snows)
  const backSnow = p3Mesh(p3Box(8.4, 1, 3.4), PN_C.snow, { p: [0, 0.1, -1.8] }); back.add(backSnow);
  return Object.assign(g, { front, back,
    lights(u: number) { winMat.color.copy(blue).lerp(yellow, u); winMat.emissive.copy(winMat.color); winMat.emissiveIntensity = 0.1 + u * 0.9; },
    backSnow(h: number) { backSnow.visible = h > 0.01; backSnow.scale.y = Math.max(0.01, h); backSnow.position.y = 0.08 + h / 2; } });
};

// ---------- snow slab on a roof frame: pose(h, s, fall): thickness, slide distance down the slope, seconds falling
const pnSlab = () => {
  const slabMat = p3Mat(PN_C.snow, 0, 0.95), slab = p3Mesh(p3Box(7.6, 1, 3.0), slabMat), white = new THREE.Color(PN_C.snow), peach = new THREE.Color('#ffc58f');
  const warm = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 2.9), new THREE.MeshBasicMaterial({ color: '#ff8a2a', transparent: true, opacity: 0, depthWrite: false }));
  warm.rotation.x = -Math.PI / 2;
  const g = p3Group(slab, warm);
  return Object.assign(g, {
    pose(h: number, s = 0, fall = 0, heat = 0) {
      g.visible = h > 0.01;
      const f = Math.max(0, fall), drop = 4.9 * f * f;
      slab.scale.y = Math.max(0.01, h);
      // world "down" inside the tilted frame is (0, -cos a, sin a)
      g.position.set(0, 0.17 + h / 2 - drop * Math.cos(PN_A), 1.8 + s + f * 3.4 + drop * Math.sin(PN_A));
      g.rotation.x = f * 1.1;
      slab.position.y = 0; warm.position.y = -h / 2 + 0.01;
      (warm.material as THREE.MeshBasicMaterial).opacity = 0.75 * heat;
      slabMat.color.copy(white).lerp(peach, heat * 0.8); slabMat.emissive.copy(slabMat.color); slabMat.emissiveIntensity = heat * 0.35;
    },
  });
};

// ---------- snow guards: a bar and brackets along the eave. pop(u per bracket via t)
const pnGuards = () => {
  const items: THREE.Object3D[] = [], g = p3Group();
  const bar = p3Mesh(p3Box(7.8, 0.07, 0.07), PN_C.metal, { p: [0, 0.34, 3.42], rough: 0.4 }); g.add(bar);
  for (let i = 0; i < 14; i++) { const b = p3Mesh(p3Box(0.1, 0.34, 0.12), PN_C.metal, { p: [-3.6 + i * (7.2 / 13), 0.2, 3.42], r: [-0.25, 0, 0], rough: 0.4 }); g.add(b); items.push(b); }
  return Object.assign(g, { pop(t: number, t0: number) {
    g.visible = t0 !== -1 && t >= t0;
    items.forEach((b, k) => { const u = p3Spring(t, t0 + k * 0.03, 220, 14); b.scale.set(1, Math.max(0.01, u), 1); });
    bar.scale.x = Math.max(0.01, p3Ramp(t, t0, t0 + 0.45));
  } });
};

// ---------- car (long axis on z, nose to +z) and the snow mound that buries it
const pnCar = (color: string) => {
  const g = p3Group(
    p3Mesh(p3Box(1.9, 0.65, 4.0), color, { p: [0, 0.6, 0] }),
    p3Mesh(p3Box(1.7, 0.6, 2.1), color, { p: [0, 1.2, -0.25] }),
    p3Mesh(p3Box(1.72, 0.44, 1.7), PN_C.glass, { p: [0, 1.2, -0.25], s: [1.0, 1, 1.24], rough: 0.25 }),
    p3Mesh(p3Box(0.4, 0.16, 0.05), '#fff3c4', { p: [0.6, 0.7, 2.01], e: 0.4 }), p3Mesh(p3Box(0.4, 0.16, 0.05), '#fff3c4', { p: [-0.6, 0.7, 2.01], e: 0.4 }));
  for (const x of [0.92, -0.92]) for (const z of [1.3, -1.3]) g.add(p3Mesh(p3Cyl(0.36, 0.36, 0.3, 14), PN_C.tire, { p: [x, 0.36, z], r: [0, 0, Math.PI / 2] }));
  return g;
};
const pnMound = () => {
  const m = p3Mesh(new THREE.SphereGeometry(1, 16, 9, 0, Math.PI * 2, 0, Math.PI / 2), PN_C.snow, { rough: 0.95 });
  const g = p3Group(m);
  // bury(u): 0 hidden .. 1 full (springs past 1 a little)
  return Object.assign(g, { bury(u: number) { g.visible = u > 0.01; m.scale.set(1.55 * Math.max(0.01, u), 2.0 * Math.max(0.01, u), 2.6 * Math.max(0.01, u)); } });
};

// ---------- people: a real skeleton (neck, shoulders, elbows, wrists, waist, hips, knees, ankles). Faces +z.
interface PnLook { shirt: string; pants: string; shoes: string; skin: string; hair: string; beanie?: string; beard?: boolean; mustache?: boolean; belly?: number }
interface PnPose { waist: Vec3; neck: Vec3; shL: Vec3; shR: Vec3; elL: number; elR: number; hipL: number; hipR: number; knL: number; knR: number; lift: number; mouth: number }
const pnPerson = (o: PnLook) => {
  const root = pnJ(), hips = pnJ([0, 0.95, 0]); root.add(hips);
  hips.add(p3Mesh(p3Box(0.36, 0.2, 0.24), o.pants));
  const waist = pnJ([0, 0.08, 0]); hips.add(waist);
  waist.add(p3Mesh(p3Cyl(0.21, 0.17, 0.56, 10), o.shirt, { p: [0, 0.29, 0], s: [1, 1, 0.66] }));
  if (o.belly) waist.add(p3Mesh(p3Ball(0.19, 12, 9), o.shirt, { p: [0, 0.18, 0.06], s: [1, 0.9, o.belly] }));
  const neck = pnJ([0, 0.56, 0]); waist.add(neck);
  neck.add(p3Mesh(p3Cyl(0.055, 0.06, 0.1, 8), o.skin, { p: [0, 0.05, 0] }));
  const head = pnJ([0, 0.18, 0]); neck.add(head);
  head.add(p3Mesh(p3Ball(0.135, 14, 10), o.skin, { s: [1, 1.1, 1] }));
  head.add(p3Mesh(p3Ball(0.03, 8, 6), o.skin, { p: [0, -0.01, 0.135] }));                                   // nose
  for (const s of [1, -1]) head.add(p3Mesh(p3Ball(0.018, 8, 6), '#1d1f26', { p: [s * 0.05, 0.035, 0.122] }));   // eyes
  const mouth = p3Mesh(p3Box(0.06, 0.02, 0.02), '#5a2420', { p: [0, -0.06, 0.128] }); head.add(mouth);
  if (o.beanie) head.add(p3Mesh(new THREE.SphereGeometry(0.145, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), o.beanie, { p: [0, 0.03, 0], s: [1, 1.05, 1] }), p3Mesh(p3Cyl(0.15, 0.15, 0.05, 14), o.beanie, { p: [0, 0.03, 0] }));
  else { for (const s of [1, -1]) head.add(p3Mesh(p3Ball(0.06, 8, 6), o.hair, { p: [s * 0.12, 0.0, -0.03], s: [0.6, 1, 1.2] })); head.add(p3Mesh(p3Ball(0.07, 8, 6), o.hair, { p: [0, -0.01, -0.12], s: [1.5, 0.9, 0.6] })); }
  if (o.beard) head.add(p3Mesh(p3Ball(0.1, 10, 7), o.hair, { p: [0, -0.09, 0.06], s: [1.1, 0.8, 0.8] }));
  if (o.mustache) for (const s of [1, -1]) head.add(p3Mesh(p3Ball(0.045, 8, 6), o.hair, { p: [s * 0.04, -0.035, 0.13], s: [1.3, 0.6, 0.7], r: [0, 0, s * 0.3] }));
  const arm = (s: number) => {
    const sh = pnJ([s * 0.25, 0.5, 0]); waist.add(sh);
    sh.add(p3Mesh(p3Ball(0.075, 8, 6), o.shirt), p3Mesh(p3Cyl(0.06, 0.068, 0.3, 8), o.shirt, { p: [0, -0.15, 0] }));
    const el = pnJ([0, -0.3, 0]); sh.add(el);
    el.add(p3Mesh(p3Ball(0.058, 8, 6), o.shirt), p3Mesh(p3Cyl(0.048, 0.057, 0.26, 8), o.shirt, { p: [0, -0.13, 0] }));
    const wr = pnJ([0, -0.27, 0]); el.add(wr);
    wr.add(p3Mesh(p3Box(0.08, 0.1, 0.05), o.skin, { p: [0, -0.05, 0] }), p3Mesh(p3Box(0.03, 0.05, 0.03), o.skin, { p: [-s * 0.045, -0.03, 0.02] }));
    return { sh, el };
  };
  const leg = (s: number) => {
    const hp = pnJ([s * 0.1, 0, 0]); hips.add(hp);
    hp.add(p3Mesh(p3Cyl(0.075, 0.09, 0.45, 8), o.pants, { p: [0, -0.225, 0] }));
    const kn = pnJ([0, -0.45, 0]); hp.add(kn);
    kn.add(p3Mesh(p3Ball(0.07, 8, 6), o.pants), p3Mesh(p3Cyl(0.058, 0.072, 0.42, 8), o.pants, { p: [0, -0.21, 0] }));
    const an = pnJ([0, -0.42, 0]); kn.add(an);
    an.add(p3Mesh(p3Box(0.11, 0.08, 0.25), o.shoes, { p: [0, -0.04, 0.05] }));
    return { hp, kn };
  };
  const L = arm(1), R = arm(-1), LL = leg(1), LR = leg(-1);
  const apply = (p: PnPose) => {
    waist.rotation.set(...p.waist); neck.rotation.set(...p.neck); L.sh.rotation.set(...p.shL); R.sh.rotation.set(...p.shR);
    L.el.rotation.x = p.elL; R.el.rotation.x = p.elR; LL.hp.rotation.x = p.hipL; LR.hp.rotation.x = p.hipR; LL.kn.rotation.x = p.knL; LR.kn.rotation.x = p.knR;
    hips.position.y = 0.95 + p.lift; mouth.scale.y = 1 + p.mouth * 3.5;
  };
  return Object.assign(root, { apply });
};
const pnPoses: Record<string, (t: number) => PnPose> = {
  idle: (t) => { const b = Math.sin(t * 2.2); return { waist: [0.02 * b, 0, 0], neck: [0.03 * b, 0, 0], shL: [0, 0, 0.12], shR: [0, 0, -0.12], elL: -0.18, elR: -0.18, hipL: 0, hipR: 0, knL: 0.04, knR: 0.04, lift: 0, mouth: 0 }; },
  point: (t) => { const b = Math.sin(t * 2.2); return { waist: [-0.05, 0, 0], neck: [-0.45, 0, 0], shL: [0, 0, 0.14], shR: [-2.55 + 0.04 * b, 0, -0.15], elR: -0.08, elL: -0.2, hipL: 0, hipR: 0, knL: 0.04, knR: 0.04, lift: 0, mouth: 0.3 }; },
  cheer: (t) => { const b = Math.abs(Math.sin(t * 7)); return { waist: [-0.06, 0, 0], neck: [-0.2, 0, 0], shL: [0, 0, 2.55], shR: [0, 0, -2.55], elL: -0.25, elR: -0.25, hipL: -0.1 * b, hipR: -0.1 * b, knL: 0.22 * b, knR: 0.22 * b, lift: -0.04 * b + 0.02, mouth: 0.8 }; },
  shock: (t) => { const b = Math.sin(t * 18); return { waist: [-0.12, 0, 0.02 * b], neck: [-0.12, 0, 0], shL: [-2.5, 0, 0.5], shR: [-2.5, 0, -0.5], elL: -1.75, elR: -1.75, hipL: 0, hipR: 0, knL: 0.08, knR: 0.08, lift: 0, mouth: 1 }; },
  laugh: (t) => { const b = Math.sin(t * 17); return { waist: [-0.28 + 0.05 * b, 0, 0], neck: [-0.35 + 0.04 * b, 0, 0], shL: [-0.65, 0, 0.18], shR: [-1.6 + 0.08 * b, -0.25, -0.15], elL: -1.6, elR: -0.15, hipL: 0.05, hipR: 0.05, knL: 0.1, knR: 0.1, lift: 0.015 * Math.abs(b), mouth: 1 }; },
};
// pose a person: from pose a to pose b, u 0..1 (blends angles)
const pnPose = (p: any, a: string, b: string, u: number, t: number) => {
  const A = pnPoses[a](t), B = pnPoses[b](t), k = p3Smooth(p3Clamp(u)), m = (x: number, y: number) => p3Lerp(x, y, k), v = (x: Vec3, y: Vec3): Vec3 => [m(x[0], y[0]), m(x[1], y[1]), m(x[2], y[2])];
  p.apply({ waist: v(A.waist, B.waist), neck: v(A.neck, B.neck), shL: v(A.shL, B.shL), shR: v(A.shR, B.shR), elL: m(A.elL, B.elL), elR: m(A.elR, B.elR), hipL: m(A.hipL, B.hipL), hipR: m(A.hipR, B.hipR), knL: m(A.knL, B.knL), knR: m(A.knR, B.knR), lift: m(A.lift, B.lift), mouth: m(A.mouth, B.mouth) });
};

// ---------- sun, snowfall, trees
const pnSun = () => p3Group(new THREE.Mesh(p3Ball(2.2, 20, 14), new THREE.MeshBasicMaterial({ color: '#ffd24a' })),
  new THREE.Mesh(p3Ball(3.4, 20, 14), new THREE.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, opacity: 0.35, depthWrite: false })));
const pnSnowfall = (n = 600) => {
  const sw = p3Swarm(n, new THREE.IcosahedronGeometry(0.06, 0), new THREE.MeshBasicMaterial({ color: '#ffffff' })), r = p3Rnd(11);
  const seeds = Array.from({ length: n }, () => [r(), r(), r(), r()]);
  // pose(t, density 0..1, center, width, depth, height, speed)
  return Object.assign(sw, { pose(t: number, d: number, c: Vec3 = [0, 0, 0], W = 30, D = 20, H = 14, v = 1.3) {
    seeds.forEach((q, i) => {
      if (q[3] > d) { sw.hide(i); return; }
      const y = H - (((t * v * (0.7 + 0.6 * q[2]) + q[1] * H) % H) + H) % H;
      sw.put(i, c[0] + (q[0] - 0.5) * W + Math.sin(t * 1.3 + i) * 0.3, c[1] + y, c[2] + (q[2] - 0.5) * D, 1 + q[1]);
    });
    sw.done();
  } });
};

// ---------- dump truck (faces -x; the bed tips up about its rear end at +x)
const pnTruck = () => {
  const Y = '#f2b632', g = p3Group(
    p3Mesh(p3Box(6.2, 0.35, 2.1), '#3a3f4b', { p: [0, 0.75, 0] }),
    p3Mesh(p3Box(1.9, 1.9, 2.2), Y, { p: [-2.4, 1.9, 0] }),
    p3Mesh(p3Box(0.08, 0.8, 1.8), PN_C.glass, { p: [-3.36, 2.3, 0], rough: 0.25 }));
  for (const x of [-2.3, 1.0, 2.2]) for (const z of [1.05, -1.05]) g.add(p3Mesh(p3Cyl(0.52, 0.52, 0.4, 14), PN_C.tire, { p: [x, 0.52, z], r: [Math.PI / 2, 0, 0] }));
  const bed = pnJ([3.0, 1.0, 0]); g.add(bed);
  const bm = PN_C.roof2;
  bed.add(p3Mesh(p3Box(4.4, 0.15, 2.2), bm, { p: [-2.2, 0.08, 0] }), p3Mesh(p3Box(4.4, 1.1, 0.12), bm, { p: [-2.2, 0.6, 1.05] }), p3Mesh(p3Box(4.4, 1.1, 0.12), bm, { p: [-2.2, 0.6, -1.05] }), p3Mesh(p3Box(0.12, 1.4, 2.2), bm, { p: [-4.35, 0.7, 0] }));
  const load = p3Mesh(new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), PN_C.snow, { rough: 0.95 });
  load.scale.set(2.1, 1.2, 1.0); bed.add(load);
  // tip(u bed 0..1, out 0..1 how far the load has left)
  return Object.assign(g, { tip(u: number, out: number) {
    bed.rotation.z = 0.85 * p3Clamp(u);
    load.visible = out < 0.98; load.position.set(-2.2 + out * 3.6, 0.15 - out * 1.2, 0); load.scale.set(2.1 * (1 - out * 0.4), 1.2, 1.0);
  } });
};

// ---------- the lab: cutaway of the roof edge, and the ice rink
const pnLab = () => {
  const s = new THREE.Scene(); s.background = new THREE.Color(PN_C.lab); s.environment = PN.st.scene.environment;
  s.add(new THREE.HemisphereLight('#e8f1ff', '#2a3550', 1.1));
  const key = new THREE.DirectionalLight('#ffffff', 1.5); key.position.set(10, 12, 8); s.add(key);
  // cutaway (at the origin, seen from +x). Layers along the slope (+z down).
  const cut = pnJ([0, 0, 0]); cut.rotation.x = PN_A; s.add(cut);
  cut.add(p3Mesh(p3Box(1.4, 0.35, 7), '#8a5a3b', { p: [0, -0.3, 0] }), p3Mesh(p3Box(1.42, 0.08, 7), PN_C.roof, { p: [0, -0.1, 0] }));
  const glass = p3Mesh(p3Box(1.3, 0.14, 5.2), '#16295c', { p: [0, 0.04, -0.4], rough: 0.15 }); cut.add(glass);
  cut.add(p3Mesh(p3Box(1.31, 0.025, 5.2), '#9ee7ff', { p: [0, 0.12, -0.4], e: 0.6 }));
  const water = p3Mesh(p3Box(1.25, 0.06, 1), '#3aa0ff', { p: [0, 0.16, -0.4], e: 0.35, rough: 0.1 }); cut.add(water);
  const block = p3Mesh(p3Box(1.2, 1.1, 3.0), PN_C.snow, { rough: 0.95 }); cut.add(block);
  const arrow = p3Arrow([0.9, 1.0, -1.2], [0, 0, 1], 2.6, C3.yellow, 0.12); cut.add(arrow);
  PN.cut = { group: cut,
    // pose(melt 0..1 water film, s slide distance, arrow 0..1)
    pose(melt: number, sl: number, ar: number) {
      water.visible = melt > 0.01; water.scale.z = Math.max(0.01, 5.0 * melt); water.position.z = -0.4;
      block.position.set(0, 0.19 + 0.06 * melt + 0.55, -0.9 + sl);
      arrow.grow(ar); arrow.visible = ar > 0.01;
    } };
  // ice rink (at x 40): glossy pale-blue ice, white boards, a snow block gliding
  const rink = pnJ([40, 0, 0]); s.add(rink);
  const ice = p3Mesh(p3Box(16, 0.1, 8), '#8fc9ea', { rough: 0.08 }); ice.receiveShadow = true; rink.add(ice);
  for (const z of [4.1, -4.1]) rink.add(p3Mesh(p3Box(16.4, 0.8, 0.2), '#ffffff', { p: [0, 0.4, z] }));
  for (const x of [8.1, -8.1]) rink.add(p3Mesh(p3Box(0.2, 0.8, 8.4), '#ffffff', { p: [x, 0.4, 0] }));
  for (const x of [-4, 0, 4]) rink.add(p3Mesh(p3Box(0.12, 0.02, 8), x === 0 ? '#e5484d' : '#2f6fde', { p: [x, 0.06, 0] }));
  const puck = p3Mesh(p3Box(1.6, 0.9, 1.6), PN_C.snow, { rough: 0.95 }); rink.add(puck);
  PN.rink = { group: rink, pose(x: number) { puck.position.set(x, 0.5, 0); puck.rotation.y = x * 0.08; } };
  return s;
};

// ---------- the whole street, built once
const pnInit = (w: World) => {
  if (PN.st) return PN.st;
  const st = PN.st = p3Stage(w, { finish: { vignette: 0.42, grain: 0.01 } }), scene = st.scene;
  scene.background = new THREE.Color(PN_C.day);
  PN.hemi = new THREE.HemisphereLight('#dff1ff', '#6b8f5a', 0.95); scene.add(PN.hemi);
  const sun = PN.light = new THREE.DirectionalLight('#ffffff', 1.6); sun.position.set(14, 20, 16); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -26, right: 26, top: 26, bottom: -26, far: 80 }); scene.add(sun, sun.target);
  PN.ground = p3Ground(C3.grass); scene.add(PN.ground);
  PN.drive = [0, 12].map((x) => st.add(p3Mesh(new THREE.PlaneGeometry(2.8, 9), '#9aa0a8', { p: [x + 2.2, 0.02, 7], r: [-Math.PI / 2, 0, 0], shadow: false })));
  PN.drive.forEach((d: THREE.Mesh) => { d.receiveShadow = true; });
  PN.street = st.add(p3Mesh(new THREE.PlaneGeometry(300, 7), C3.asphalt, { p: [0, 0.03, 14], r: [-Math.PI / 2, 0, 0], shadow: false }));
  PN.house = st.add(pnHouse(PN_C.wall, PN_C.roof));
  PN.house2 = st.add(pnHouse(PN_C.wall2, PN_C.roof2)); PN.house2.position.x = 12;
  PN.panels = pnPanels(PN_HEAT); PN.house.front.add(PN.panels);
  PN.heat2 = { value: 0 }; PN.panels2 = pnPanels(PN.heat2); PN.house2.front.add(PN.panels2);
  PN.slab = pnSlab(); PN.house.front.add(PN.slab);
  PN.slab2 = pnSlab(); PN.house2.front.add(PN.slab2);
  PN.guards = pnGuards(); PN.house.front.add(PN.guards);
  PN.car = st.add(pnCar(PN_C.car)); PN.car.position.set(2.2, 0, 4.7);
  PN.mound = st.add(pnMound()); PN.mound.position.set(2.2, 0, 4.7);
  PN.car2 = st.add(pnCar(PN_C.car2)); PN.car2.position.set(14.2, 0, 4.7);
  PN.hero = st.add(pnPerson({ shirt: '#f08a24', pants: '#2c3e66', shoes: '#6b4128', skin: PN_C.skin, hair: '#6b4128', beanie: '#7d8796', beard: true }));
  PN.neighbor = st.add(pnPerson({ shirt: '#3f8f4f', pants: '#c9b28a', shoes: '#3a2a20', skin: PN_C.skin2, hair: '#f2f2f2', mustache: true, belly: 1.25 }));
  PN.sunBall = st.add(pnSun());
  PN.snow = st.add(pnSnowfall());
  PN.drips = p3Swarm(24, p3Ball(0.06, 6, 4), new THREE.MeshStandardMaterial({ color: '#7cc4ff', roughness: 0.1 })); st.add(PN.drips);
  const r = p3Rnd(5);
  PN.trees = [];
  for (let i = 0; i < 16; i++) PN.trees.push(st.add(p3Tree([-22 + i * 3.4 + r() * 1.5, 0, -9 - r() * 8], 1.0 + r() * 0.6)));
  PN.clouds = [st.add(p3Cloud([-8, 16, -24], 2)), st.add(p3Cloud([12, 19, -30], 2.4)), st.add(p3Cloud([30, 15, -26], 1.8))];
  PN.truck = st.add(pnTruck()); PN.truck.position.set(-62, 0, 0);
  PN.car3 = st.add(pnCar(PN_C.car)); PN.car3.position.set(-56.2, 0, 0); PN.car3.rotation.y = Math.PI / 2;
  PN.mound3 = st.add(pnMound()); PN.mound3.position.set(-56.2, 0, 0); PN.mound3.rotation.y = Math.PI / 2;
  PN.lab = pnLab();
  return st;
};

// ---------- the state of the whole world, set in one call (everything has a default)
interface PnState {
  sky?: number;          // 0 day .. 1 winter .. 2 night
  snowGround?: number;   // 0 green .. 1 white
  snowing?: number; snowAt?: Vec3;
  panels?: number; panelsT0?: number;   // t0 of the drop (-1 = none); panels=1 means already on
  panels2T0?: number;
  heat?: number;
  slab?: [number, number, number, number];  // h, slide, fall, warm
  slab2?: number;
  guardsT0?: number;
  bury?: number; bury3?: number;
  drips?: number;
  sun?: Vec3 | null;
  truck?: [number, number];
  lights?: number;
}
const pnState = (t: number, s: PnState) => {
  const sky = s.sky ?? 0, st = PN.st;
  st.view = st.scene;
  st.scene.background = new THREE.Color(sky <= 1 ? pnCol(PN_C.day, PN_C.winter, sky) : pnCol(PN_C.winter, PN_C.night, sky - 1));
  const night = p3Clamp(sky - 1);
  PN.hemi.intensity = p3Lerp(0.95, 0.35, night); PN.light.intensity = p3Lerp(1.6, 0.25, night) * (sky > 0.5 && sky <= 1 ? 0.8 : 1);
  PN.hemi.color.set(pnCol('#dff1ff', '#6d86c4', night));
  const sg = s.snowGround ?? 0;
  PN.ground.material.color.set(pnCol(C3.grass, '#eef4fb', sg)); PN.ground.material.emissive.set(PN.ground.material.color); PN.ground.material.emissiveIntensity = 0.08 * sg;
  PN.house.backSnow(0.35 * sg); PN.house2.backSnow(0.35 * sg);
  PN.drive.forEach((d: THREE.Mesh) => (d.material as THREE.MeshStandardMaterial).color.set(pnCol('#9aa0a8', '#e8eef6', sg * 0.8)));
  PN.trees.forEach((tr: THREE.Object3D) => tr.traverse((m: any) => { if (m.isMesh && m.material.color && m.position.y > 1.5) { m.userData.c = m.userData.c || '#' + m.material.color.getHexString(); m.material.color.set(pnCol(m.userData.c, '#e9f1f7', sg * 0.75)); } }));
  PN.snow.pose(t, s.snowing ?? 0, s.snowAt ?? [3, 0, 3]);
  PN.panels.drop(t, s.panels === 0 ? -1 : (s.panelsT0 ?? -100));
  PN.panels2.drop(t, s.panels2T0 ?? -1);
  PN_HEAT.value = s.heat ?? 0;
  const sl = s.slab || [0, 0, 0, 0];
  PN.slab.pose(sl[0], sl[1], sl[2], sl[3]);
  PN.slab2.pose(s.slab2 ?? 0);
  PN.guards.pop(t, s.guardsT0 ?? -1);
  PN.mound.bury(s.bury ?? 0); PN.car.visible = (s.bury ?? 0) < 0.97;
  PN.mound3.bury(s.bury3 ?? 0);
  const dr = s.drips ?? 0;
  for (let i = 0; i < 24; i++) {
    if (!dr) { PN.drips.hide(i); continue; }
    const ph = ((t * 0.9 + i * 0.37) % 1 + 1) % 1, x = -3.4 + (i % 12) * 0.62, y = 3.05 - ph * ph * 3.0;
    PN.drips.put(i, x, y, 3.15 + (i % 2) * 0.1, ph < 0.97 ? 1 : 0.01);
  }
  PN.drips.done();
  PN.sunBall.visible = !!s.sun; if (s.sun) PN.sunBall.position.set(...s.sun);
  const tr = s.truck || [0, 0]; PN.truck.tip(tr[0], tr[1]);
  PN.house.lights(s.lights ?? 0); PN.house2.lights(s.lights ?? 0);
  PN.clouds.forEach((c: THREE.Object3D, i: number) => { c.position.x = [-8, 12, 30][i] + Math.sin(t * 0.2 + i) * 1.5; c.visible = sky < 1.5; });
  // people: default places (scenes move them)
  PN.hero.position.set(-1.2, 0, 6.2); PN.hero.rotation.y = 0.25;
  PN.neighbor.position.set(8.4, 0, 6.6); PN.neighbor.rotation.y = -0.6;
  pnPose(PN.hero, 'idle', 'idle', 0, t); pnPose(PN.neighbor, 'idle', 'idle', 0, t);
};
// aim the sun light at what the shot looks at, so shadows stay sharp there
const pnFocus = (x: number, z: number) => { PN.light.target.position.set(x, 0, z); PN.light.position.set(x + 14, 20, z + 16); PN.light.target.updateMatrixWorld(); };

// ============ world test shots (ids test-*) ============
const pnT = (s: Scene, t: number) => t - s.t0;
const PN_TESTS = [
  { id: 'test-house', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    pnState(t, { panelsT0: s.t0 + 0.3 }); pnFocus(2, 2);
    PN.st.look([p3Lerp(16, 10, u), 9, 24], [3.5, 3.2, 1.5]); } },
  { id: 'test-hero', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    pnState(t, { panels: 1 }); pnFocus(0, 6);
    const seq = ['idle', 'point', 'cheer', 'shock'], i = Math.min(3, Math.floor(l / 1.2)), k = p3Clamp((l - i * 1.2) / 0.35);
    PN.hero.position.set(0, 0, 6); PN.hero.rotation.y = 0.3;
    pnPose(PN.hero, seq[Math.max(0, i - 1)], seq[i], i ? k : 1, t);
    PN.st.look([2.2, 1.6, 10.5], [0.2, 1.1, 6]); } },
  { id: 'test-neighbor', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    pnState(t, { panels: 1 }); pnFocus(8, 6);
    PN.neighbor.position.set(8.4, 0, 6.6); PN.neighbor.rotation.y = -0.5;
    const seq = ['idle', 'laugh', 'shock'], i = Math.min(2, Math.floor(l / 1.2)), k = p3Clamp((l - i * 1.2) / 0.35);
    pnPose(PN.neighbor, seq[Math.max(0, i - 1)], seq[i], i ? k : 1, t);
    PN.st.look([6.6, 1.6, 10.6], [8.3, 1.1, 6.6]); } },
  { id: 'test-winter', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    const g = p3Ramp(l, 0, 2.5);
    pnState(t, { panels: 1, sky: g, snowGround: g, snowing: 1, slab: [0.5 * g, 0, 0, l > 2.6 ? p3Ramp(l, 2.6, 3.2) : 0], heat: p3Ramp(l, 2.6, 3.2), sun: l > 2.6 ? [-10, 14, -30] : null });
    pnFocus(2, 2); PN.st.look([13, 8, 21], [3, 3.2, 1.5]); } },
  { id: 'test-slide', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    const sl = 1.7 * p3Ramp(l, 0.2, 1.6), fall = Math.max(0, l - 1.7), land = 1.7 + 0.62;
    pnState(t, { panels: 1, sky: 1, snowGround: 1, slab: [fall < 0.62 ? 0.5 : 0, sl, Math.min(fall, 0.62), 0], bury: p3Spring(t, s.t0 + land, 200, 14) });
    pnFocus(2, 4); PN.st.look([9, 2.4, 14], [2.2, 2.2, 3.8]); } },
  { id: 'test-guards', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    pnState(t, { panels: 1, sky: 1, snowGround: 1, slab: [p3Lerp(0.5, 0.3, p3Ramp(l, 1.2, 2.8)), 0, 0, 0], guardsT0: s.t0 + 0.2, drips: l > 1.2 ? 1 : 0 });
    pnFocus(2, 3); PN.st.look([7.5, 3.4, 8.5], [0.8, 3.0, 2.6]); } },
  { id: 'test-cut', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    pnState(t, {}); PN.st.view = PN.lab;
    PN.cut.pose(p3Ramp(l, 0.3, 1.2), 2.2 * p3Ramp(l, 1.4, 2.8), p3Ramp(l, 1.4, 1.8));
    PN.st.look([14, 0.4, 0.4], [0, 0.1, 0.4]); } },
  { id: 'test-rink', fn(t: number, u: number, s: Scene) {
    pnState(t, {}); PN.st.view = PN.lab;
    PN.rink.pose(-6 + 12 * u);
    PN.st.look([49, 9, 17], [40, 0.6, 0]); } },
  { id: 'test-truck', fn(t: number, u: number, s: Scene) { const l = pnT(s, t);
    pnState(t, { sky: 1, snowGround: 1, truck: [p3Ramp(l, 0.2, 1.4), p3Ramp(l, 1.2, 1.9)], bury3: p3Spring(t, s.t0 + 1.8, 200, 14) });
    pnFocus(-58, 0); PN.st.look([-57, 5, 25], [-59.5, 1.6, 0]); } },
  { id: 'test-night', fn(t: number, u: number, s: Scene) {
    pnState(t, { sky: 2, snowGround: 1, snowing: 1, snowAt: [13, 0, 3], panels2T0: s.t0 - 5, slab2: 0.3 * u, lights: 1, guardsT0: -100, panels: 1 });
    pnFocus(12, 3); PN.st.look([24, 8, 22], [13.5, 3.2, 2]); } },
];
p3Shots(PN_TESTS, pnInit, (t, u, shot, s) => shot.fn(t, u, s));
