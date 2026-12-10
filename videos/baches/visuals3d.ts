// Scenes of "¿Por qué los baches siempre vuelven?". The cutaway street is the same set all video (world3d.ts); each scene
// only poses it. Times are absolute video seconds; w.K('key') is when that word is said.

const bhU = (w: World, t: number) => p3Clamp((t - w.s.t0) / (w.s.t1 - w.s.t0));
const BH_TRUCK = (t: number) => (t - p3Word(100)) * 2 + 1.6;   // the truck: its middle axle is right over the patch at "dobla"
const bhBendOf = (x: number) => Math.max(0, ...[2.7, -1.6, -2.7].map((wx) => 1 - Math.abs(x + wx) / 0.9));
const BH_LEFT: Vec3 = [-1.75, 0, -0.75], BH_PILE_SPOT: Vec3 = [-2.6, 0, -1.1];

defineVisuals({
  // 1. the pothole open; LUNES: patched; VIERNES: the hole is back
  hook: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), lun = bhLab(w, 'LUNES', BH.yellow, [0, 1.1, -0.8], 0.065), vie = bhLab(w, 'VIERNES', BH.red, [0, 1.1, -0.8], 0.065);
      return (t) => { const kl = w.K('lunes'), kv = w.K('viernes'), on = t < kl ? 0 : t < kv ? p3Spring(t, kl, 260, 18) : 0;
        bhPose(S, t, { patch: on, puddle: 0.5 }); bhNoWorker(S);
        S.carA.pose(t < kv ? -14 + t * 3.2 : -30, -4.6);
        lun.pose(t < kv ? bhPop(t, kl) : 0.001); vie.pose(bhPop(t, kv)); bhCut(w, bhU(w, t) * 0.6); cap(t); }; },
  },
  // 2. the worker shovels hot asphalt in and tamps it flat: PARCHE
  parche: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), lab = bhLab(w, 'PARCHE', BH.key, [0, 0.12, -0.8], 0.05, true);
      return (t) => { const ke = w.K('echan'), ka = w.K('aplastan'), fill = p3Ramp(t, ke, ka);
        bhPose(S, t, { patch: Math.max(0.001, fill), pile: t < ka + 0.3, puddle: 0.5 });
        if (t < ka) bhWorker(S, w, t, BH_LEFT, { expr: 'stern', mode: 'stand' }, 'shovel'); else bhWorker(S, w, t, [-1.3, 0, -0.5], { expr: 'smile', mode: 'stand' }, 'tamper');
        lab.pose(bhPop(t, w.K('parche'))); bhCut(w, 0.4 + bhU(w, t) * 0.6, -0.4, 9.5); cap(t); }; },
  },
  // 3. down to the cut: the asphalt is a thin skin; under it, the stone base carries the weight: BASE
  base: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), a = bhLab(w, 'ASFALTO', '#ffffff', [-0.85, -0.12, 0.1], 0.045, true), b = bhLab(w, 'BASE', BH.key, [-0.85, -0.65, 0.1], 0.06, true);
      return (t) => { const kd = w.K('debajo'); bhPose(S, t, { patch: 1, puddle: 0.5 }); bhNoWorker(S);
        a.pose(bhPop(t, w.K('asfalto'))); b.pose(bhPop(t, w.K('base')));
        // the weight: a gentle press on the base while "aguanta todo el peso"
        if (t < kd) bhCut(w, 0.6, -0.4, 9.5); else bhSection(w, p3Ramp(t, kd, w.s.t1), -0.6); cap(t); }; },
  },
  // 4. rain; water runs down the edge cracks into the base; the drain is clogged with leaves and the puddle grows
  lluvia: {
    bg: '#8fb4d6',
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), lab = bhLab(w, 'ATASCADO', BH.red, [BH_DRAIN[0], 0.15, BH_DRAIN[2] + 0.1], 0.05, true), ag = bhLab(w, 'AGUA', '#7fd0ff', [BH_PH + 0.35, -0.6, 0.1], 0.045, true);
      return (t) => { const kl = w.K('llueve'), kg = w.K('grietas'), kd = w.K('desague');
        bhPose(S, t, { patch: 1, rain: p3Ramp(t, kl - 0.3, kl + 0.6), seep: p3Ramp(t, kg - 0.2, kg + 0.8), wet: 0.35 * p3Ramp(t, kg, kd + 2), puddle: 0.5 + 0.5 * p3Ramp(t, kd, kd + 2) }); bhNoWorker(S);
        ag.pose(t < kd ? bhPop(t, kg + 0.3) : 0.001); lab.pose(bhPop(t, kd + 0.2));
        if (t < kg - 0.2) bhCut(w, 0.3); else if (t < kd - 0.2) bhSection(w, p3Ramp(t, kg, kd)); else bhDrainCam(w, p3Ramp(t, kd, w.s.t1)); cap(t); }; },
  },
  // 5. the base soaks and turns into mud: BARRO
  barro: {
    bg: '#8fb4d6',
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), lab = bhLab(w, 'BARRO', BH.red, [1.7, -0.7, 0.1], 0.06, true);
      return (t) => { const ke = w.K('empapa'), kb = w.K('barro');
        bhPose(S, t, { patch: 1, rain: 0.5, seep: 0.6, wet: 0.35 + 0.65 * p3Ramp(t, w.s.t0, ke + 0.5), mud: p3Ramp(t, ke + 0.3, kb + 0.4), puddle: 1 }); bhNoWorker(S);
        lab.pose(bhPop(t, kb)); bhSection(w, bhU(w, t)); cap(t); }; },
  },
  // 6. wide: a loaded truck comes down the street (1 truck ≈ 1.000+ cars on the road)
  camion: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX);
      return (t) => { const x = BH_TRUCK(t); bhPose(S, t, { patch: 1, mud: 1, wet: 1, puddle: 1, truck: x, bend: bhBendOf(x) }); bhNoWorker(S);
        bhWide(w, bhU(w, t)); cap(t); }; },
  },
  // 7. the wheel bends the patch, squeezes the mud and a jet of muddy water shoots out of the cracks: BOMBEO
  bombeo: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), lab = bhLab(w, 'BOMBEO', BH.yellow, [0, 1.25, -0.6], 0.06);
      return (t) => { const kd = w.K('dobla'), kc = w.K('chorro'), x = BH_TRUCK(t);
        // after the truck, the wheels of the traffic keep pressing: one press every 1.2 s
        const press = t < kd + 1.4 ? bhBendOf(x) : Math.max(0, Math.sin((t - kd) * Math.PI / 1.2)) ** 3;
        const jet = t < kc - 1.3 ? 0 : press;
        bhPose(S, t, { patch: 1, mud: 1, wet: 1, puddle: 1, truck: x, bend: press, jet, pump: t > kc - 1.3 ? 0.6 : 0 }); bhNoWorker(S);
        S.carA.pose(t > kd + 1.4 ? -12 + ((t - kd) % 4.8) * 5 : -30, -2.2);
        lab.pose(bhPop(t, w.K('bombeo')));
        if (t < kd - 0.6) bhWide(w, 1); else bhSection(w, p3Ramp(t, kd, w.s.t1) * 0.6); cap(t); }; },
  },
  // 8. each squirt takes some of the base: a hole grows under the patch (EN EL AIRE) until it cracks and breaks
  aire: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), lab = bhLab(w, 'EN EL AIRE', BH.red, [0.2, -0.5, 0.1], 0.05, true);
      return (t) => { const ka = w.K('aire'), kr = w.K('rompe'), press = Math.max(0, Math.sin((t - w.s.t0) * Math.PI / 1.1)) ** 3;
        const hollow = p3Ramp(t, w.s.t0 + 0.3, ka), broken = p3Ramp(t, kr, kr + 0.6);
        bhPose(S, t, { patch: 1, mud: 1 - 0.3 * hollow, wet: 1, puddle: 1, hollow, crack: p3Ramp(t, w.s.t0 + 1.5, kr), broken, bend: t < kr ? press * (1 - hollow * 0.5) : 0, jet: t < kr ? press * (1 - hollow) : 0, pump: t < kr ? 0.8 : 0 }); bhNoWorker(S);
        lab.pose(t < kr + 0.4 ? bhPop(t, ka) : 0.001);
        if (t < kr) bhSection(w, bhU(w, t) * 0.8, 0); else { const s = p3Spring(t, kr, 300, 12); bhSection(w, 0.9 + 0.05 * Math.sin(s * 9) * (1 - p3Clamp(t - kr))); }
        cap(t); }; },
  },
  // 9. the fix is not on top (✗ ARRIBA) but below: dig the mud out to firm ground, fill with clean stone, unclog the drain
  arreglo: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), no = bhLab(w, '✗ ARRIBA', BH.red, [0, 1.0, -0.8], 0.05), ok = bhLab(w, 'SUELO FIRME', BH.key, [-1.6, -1.12, 0.1], 0.045, true);
      return (t) => { const kr = w.K('arriba'), kb = w.K('abajo'), ks = w.K('sacar'), kf = w.K('firme'), kd = w.K('desatascar');
        const out = p3Ramp(t, ks, kf - 0.3), fill = p3Ramp(t, kf - 0.6, kf + 0.3), drain = p3Ramp(t, kd + 0.2, w.s.t1 - 0.2);
        bhPose(S, t, { patch: t < kb ? 1 : 0, broken: 0, mud: 1 - out, wet: 1 - out, hollow: t < kb ? 0.6 : 0.6 * (1 - fill), clean: fill, puddle: 1 - drain, clog: t < kd ? 1 : 0, drain: t < kd ? 0 : drain });
        if (t < kd) bhWorker(S, w, t, [-1.3, 0, -2.3], { expr: t < kf ? 'stern' : 'smile', mode: 'stand' }, t < kb ? null : 'shovel');
        else bhWorker(S, w, t, [BH_DRAIN[0] - 0.9, 0, BH_DRAIN[2] + 0.6], { expr: 'grin', mode: 'stand' });
        no.pose(t < kb ? bhPop(t, kr) : 0.001); ok.pose(t < kd ? bhPop(t, kf) : 0.001);
        if (t < kb) bhCut(w, 0.5, -0.3); else if (t < kd - 0.1) bhSection(w, p3Ramp(t, kb, kd), -0.4); else bhDrainCam(w, p3Ramp(t, kd, w.s.t1)); cap(t); }; },
  },
  // 10. the street fixed: new patch on clean stone, cars go over and nothing squirts; ends on the hook's shot (loop)
  cierre: {
    bg: BH.sky,
    build(w) { const S = bhSet(w), cap = dioCaptions(w, BH_FIX), ok = bhLab(w, '✓', BH.key, [0, 0.9, -0.8], 0.07);
      return (t) => { const kv = w.K('vuelve'), ka = w.K('agujero'), lt = t - w.s.t0;
        bhPose(S, t, { patch: t < ka ? 1 : 0, clean: t < ka ? 1 : 0, clog: 0, puddle: 0, bend: 0 }); bhNoWorker(S);
        S.carA.pose(-12 + lt * 6, -0.95); S.carB.pose(10 - lt * 5, -4.6, -1);
        ok.pose(t < ka ? bhPop(t, kv) : 0.001);
        if (t < ka - 0.3) bhCut(w, 0.6 - 0.6 * p3Ramp(t, kv, ka - 0.3), 0, 10.5 + 0.6 * bhU(w, t)); else bhCut(w, 0); cap(t); }; },
  },
});
