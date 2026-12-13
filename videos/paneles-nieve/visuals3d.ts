// Scenes of "paneles-nieve": each one only poses the world (world3d.ts) and runs its camera shot.
const pnK = (s: Scene, id: string) => (s.keys || []).find((k) => k.id === id)?.t ?? s.t0 + 0.5;
const PN_WINTER = { panels: 1, sky: 1, snowGround: 1 };
const PN_SHOTS = [
  { id: 'hook', fn(t: number, u: number, s: Scene) {
    pnState(t, { panels: 1, sun: [-14, 18, -30], heat: 0 }); pnFocus(2, 3); PN.neighbor.visible = false;
    PN.hero.position.set(4.9, 0, 7.4); PN.hero.rotation.y = 0.35;
    pnPose(PN.hero, 'idle', 'cheer', p3Ramp(t, pnK(s, 'luz') - 0.2, pnK(s, 'luz') + 0.15), t);
    PN.st.look([p3Lerp(18, 14, u), 8.5, p3Lerp(27, 24, u)], [2.5, 3.0, 2.5]); } },
  { id: 'install', fn(t: number, u: number, s: Scene) {
    pnState(t, { panelsT0: pnK(s, 'doce') - 0.3 }); pnFocus(2, 3); PN.neighbor.visible = false;
    PN.hero.position.set(4.9, 0, 7.4); PN.hero.rotation.y = 0.35;
    pnPose(PN.hero, 'idle', 'point', p3Ramp(t, s.t0, s.t0 + 0.35), t);
    PN.st.look([p3Lerp(11, 9.5, u), 10.5, 15], [0.8, 4.0, 2.2]); } },
  { id: 'vecino', fn(t: number, u: number, s: Scene) {
    pnState(t, { panels: 1 }); pnFocus(6, 6);
    PN.neighbor.position.set(8.0, 0, 7.2); PN.neighbor.rotation.y = -0.55;
    pnPose(PN.neighbor, 'idle', 'laugh', p3Ramp(t, pnK(s, 'rie') - 0.25, pnK(s, 'rie') + 0.1), t);
    pnPose(PN.hero, 'idle', 'idle', 0, t);
    PN.st.look([p3Lerp(10.5, 10, u), 2.1, 13.5], [6.6, 1.9, 5.5]); } },
  { id: 'winter', fn(t: number, u: number, s: Scene) {
    const g = p3Ramp(t, s.t0, pnK(s, 'nieve') + 0.4), h = 0.5 * p3Ramp(t, pnK(s, 'nieve'), pnK(s, 'tapa') + 0.8);
    pnState(t, { panels: 1, sky: g, snowGround: p3Ramp(t, pnK(s, 'nieve') - 0.4, pnK(s, 'tapa') + 0.6), snowing: 0.3 + 0.7 * g, slab: [h, 0, 0, 0] });
    PN.hero.visible = PN.neighbor.visible = false; pnFocus(2, 2);
    PN.st.look([p3Lerp(12, 10, u), 9.5, 16], [1.2, 3.9, 1.6]); } },
  { id: 'sun', fn(t: number, u: number, s: Scene) {
    const rise = p3Ramp(t, s.t0, pnK(s, 'sol') + 0.3), heat = p3Ramp(t, pnK(s, 'calientan') - 0.2, pnK(s, 'calientan') + 0.4);
    pnState(t, { ...PN_WINTER, sky: 1 - 0.35 * rise, sun: [-18, p3Lerp(2, 13, rise), -40], slab: [0.5, 0, 0, heat] });
    PN.hero.visible = PN.neighbor.visible = false; pnFocus(2, 2);
    PN.st.look([p3Lerp(9, 11, u), 7.5, 18], [-0.5, 5.6, -4]); } },
  { id: 'ice', fn(t: number, u: number, s: Scene) {
    pnState(t, {}); PN.st.view = PN.lab;
    const k = pnK(s, 'pista');
    PN.rink.pose(-6.5 + 13 * p3Clamp((t - s.t0) / (s.t1 - s.t0 + 0.6)));
    PN.st.look([p3Lerp(47, 45.5, u), 6.5, 12.5], [40, 0.6, 0]); void k; } },
  { id: 'slide', fn(t: number, u: number, s: Scene) {
    pnState(t, {}); PN.st.view = PN.lab;
    PN.cut.pose(p3Ramp(t, pnK(s, 'derrite') - 0.3, pnK(s, 'derrite') + 0.5), 2.2 * p3Ramp(t, pnK(s, 'bloque'), s.t1), p3Ramp(t, pnK(s, 'resbalar') - 0.2, pnK(s, 'resbalar') + 0.3));
    PN.st.look([14, p3Lerp(0.6, 0.2, u), 0.4], [0, 0.1, 0.4]); } },
  { id: 'golpe', fn(t: number, u: number, s: Scene) {
    const g = pnK(s, 'golpe'), sl = 1.7 * p3Ramp(t, s.t0, g), fall = Math.max(0, t - g) * 0.35;
    pnState(t, { ...PN_WINTER, slab: [0.5, sl, fall, 0], snowing: 0.12 });
    PN.hero.visible = PN.neighbor.visible = false; pnFocus(2, 4);
    PN.st.look([p3Lerp(9.5, 8.5, u), 2.4, 14], [2.2, 2.6, 3.6]); } },
  { id: 'truck', fn(t: number, u: number, s: Scene) {
    const c = pnK(s, 'camion'), n = pnK(s, 'nieve');
    pnState(t, { sky: 1, snowGround: 1, truck: [p3Ramp(t, c, n), p3Ramp(t, n - 0.3, n + 0.25)], bury3: p3Spring(t, n + 0.15, 200, 14) });
    PN.hero.visible = PN.neighbor.visible = false; pnFocus(-58, 0);
    PN.st.look([p3Lerp(-57, -58, u), 6, 32], [-59.2, 1.8, 0]); } },
  { id: 'pum', fn(t: number, u: number, s: Scene) {
    const p = pnK(s, 'pum'), fall = 0.42 + Math.max(0, t - s.t0), land = s.t0 + 0.2;
    pnState(t, { ...PN_WINTER, slab: [t < land ? 0.5 : 0, 1.7, Math.min(fall, 0.62), 0], bury: p3Spring(t, land, 200, 13) });
    PN.neighbor.visible = false; pnFocus(2, 4);
    PN.hero.position.set(4.9, 0, 7.6); PN.hero.rotation.y = -0.1;
    pnPose(PN.hero, 'idle', 'shock', p3Ramp(t, land + 0.1, land + 0.45), t);
    const shake = t > land ? 0.12 * Math.exp(-(t - land) * 5) * Math.sin((t - land) * 60) : 0;
    PN.st.look([p3Lerp(9.5, 10.5, u), 2.4 + shake, 14.5], [1.8, 2.0 + shake, 4.6]); void p; } },
  { id: 'guards', fn(t: number, u: number, s: Scene) {
    pnState(t, { ...PN_WINTER, guardsT0: pnK(s, 'rejitas') - 0.1 });
    PN.hero.visible = PN.neighbor.visible = false; pnFocus(2, 3);
    PN.st.look([p3Lerp(8, 7, u), 3.6, 9], [0.8, 3.0, 2.6]); } },
  { id: 'hold', fn(t: number, u: number, s: Scene) {
    const a = pnK(s, 'arriba'), h = p3Lerp(0.5, 0.28, p3Ramp(t, pnK(s, 'poquito') - 0.5, s.t1 + 1));
    pnState(t, { ...PN_WINTER, sky: 0.7, slab: [p3Spring(t, s.t0, 200, 16) * h, 0, 0, 0], guardsT0: -100, drips: t > a ? 1 : 0, sun: [-4, 17, -32] });
    PN.neighbor.visible = false; pnFocus(2, 4);
    PN.hero.position.set(4.9, 0, 7.4); PN.hero.rotation.y = 0.35;
    pnPose(PN.hero, 'idle', 'cheer', p3Ramp(t, a - 0.2, a + 0.2), t);
    PN.st.look([p3Lerp(14, 12.5, u), 5.5, 19], [1.8, 3.2, 3.5]); } },
  { id: 'fact', fn(t: number, u: number, s: Scene) {
    pnState(t, { ...PN_WINTER, sky: 0.7, slab: [0.4, 0, 0, 0], guardsT0: -100, sun: [-4, 17, -32] });
    PN.hero.visible = PN.neighbor.visible = false; pnFocus(2, 3);
    const k = p3Ramp(t, s.t0, s.t1);
    PN.st.look([p3Lerp(6.5, 16, k), p3Lerp(3.8, 9, k), p3Lerp(7.5, 22, k)], [p3Lerp(-0.4, 3, k), p3Lerp(3.1, 3.2, k), p3Lerp(2.6, 1.5, k)]); } },
  { id: 'twist', fn(t: number, u: number, s: Scene) {
    const n = pnK(s, 'noche'), night = p3Ramp(t, n - 0.2, n + 0.35);
    pnState(t, { ...PN_WINTER, sky: 0.7 + 1.3 * night, panels2T0: pnK(s, 'paneles') - 0.7, guardsT0: -100, snowing: night, snowAt: [13, 0, 3],
      slab2: 0.35 * p3Ramp(t, n, s.t1 + 0.5), lights: night, sun: night < 0.5 ? [-4, 17, -32] : null });
    PN.hero.visible = false; pnFocus(12, 4);
    PN.neighbor.position.set(16.6, 0, 7.6); PN.neighbor.rotation.y = 0.1; PN.neighbor.visible = night < 0.5;
    pnPose(PN.neighbor, 'idle', 'cheer', p3Ramp(t, pnK(s, 'paneles') - 0.2, pnK(s, 'paneles') + 0.2), t);
    PN.st.look([p3Lerp(22, 20, u), 8.5, 23], [12.5, 3.4, 2.5]); } },
];
p3Shots(PN_SHOTS, pnInit, (t, u, shot, s) => { PN.hero.visible = PN.neighbor.visible = true; shot.fn(t, u, s); });
