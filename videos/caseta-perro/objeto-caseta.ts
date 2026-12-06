// Objeto añadido a la plantilla «Shorts 3D de Animales» (src/motor/objetos.ts) para este video. Registro en CREAR:
//   "caseta-suelo": caseta({ grande: true }), "caseta-patas": caseta({ grande: true, patas: true }), "caseta-justa": caseta({ patas: true }),
//   "caseta-lado": caseta({ patas: true, lado: true }), "caseta-solapa": caseta({ patas: true, lado: true, solapa: true }),
// ================================================================ CASETA DEL PERRO (añadida para Curiosfera)
// grande: demasiado amplia para calentarla; patas: suelo elevado; lado: puerta desplazada a un lado; solapa: cortina en la puerta
const caseta = (o: { grande?: boolean; patas?: boolean; lado?: boolean; solapa?: boolean }) => (): Objeto => {
  const g = new THREE.Group();
  const an = o.grande ? 2.6 : 1.7, fo = o.grande ? 1.9 : 1.3, al = o.grande ? 1.7 : 1.3, y0 = o.patas ? 0.32 : 0;
  const madera = "#d3ad80", pw = 0.62, ph = 0.82, px = o.lado ? -an / 2 + 0.2 + pw / 2 : 0;
  if (o.patas) for (const sx of [-1, 1]) for (const sz of [-1, 1]) caja(g, [0.14, y0, 0.14], [sx * (an / 2 - 0.12), y0 / 2, sz * (fo / 2 - 0.12)], C.maderaOscura, false);
  caja(g, [an, 0.08, fo], [0, y0 + 0.04, 0], C.maderaOscura, false);
  caja(g, [an, al, 0.08], [0, y0 + al / 2, -fo / 2], madera, true);
  for (const s of [-1, 1]) caja(g, [0.08, al, fo], [s * an / 2, y0 + al / 2, 0], madera, true);
  // frente con el hueco de la puerta: panel izquierdo, panel derecho y dintel
  const izq = px - pw / 2 + an / 2, der = an / 2 - (px + pw / 2);
  if (izq > 0.02) caja(g, [izq, al, 0.08], [-an / 2 + izq / 2, y0 + al / 2, fo / 2], madera, true);
  if (der > 0.02) caja(g, [der, al, 0.08], [an / 2 - der / 2, y0 + al / 2, fo / 2], madera, true);
  caja(g, [pw, al - ph, 0.08], [px, y0 + ph + (al - ph) / 2, fo / 2], madera, true);
  const hueco = new THREE.Mesh(new THREE.PlaneGeometry(pw, ph), plano("#4a3a2a"));
  hueco.position.set(px, y0 + ph / 2 + 0.08, fo / 2 - 0.05); g.add(hueco);
  if (o.solapa) for (let k = 0; k < 4; k++) caja(g, [pw / 4 - 0.02, ph - 0.06, 0.02], [px - pw / 2 + pw / 8 + k * pw / 4, y0 + 0.08 + (ph - 0.06) / 2, fo / 2 + 0.06], "#6f8fae", false);
  // frontones: triángulos delante y detrás, bajo el tejado
  const tri = new THREE.Shape([new THREE.Vector2(-fo / 2, 0), new THREE.Vector2(fo / 2, 0), new THREE.Vector2(0, fo * 0.36)]);
  for (const s of [-1, 1]) { const geo = new THREE.ExtrudeGeometry(tri, { depth: 0.08, bevelEnabled: false }); geo.translate(0, 0, -0.04); pieza(g, geo, madera, [s * an / 2, y0 + al, 0], { rot: [0, Math.PI / 2, 0] }); }
  // tejado a dos aguas
  for (const s of [-1, 1]) caja(g, [an + 0.3, 0.09, fo * 0.62], [0, y0 + al + fo * 0.17, s * fo * 0.26], "#c0614f", true, [s * 0.62, 0, 0]);
  return { g, radio: Math.max(an, fo) / 2 + 0.1, alto: y0 + al + 0.5 };
};

