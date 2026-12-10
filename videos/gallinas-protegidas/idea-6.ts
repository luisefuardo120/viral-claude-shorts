// Idea propia 6. Guion: Guiones/6 - Nunca dejes a tus gallinas sin protección.txt
// Las gallinas en su corral del jardín: llega un zorro que escarba (malla enterrada), un halcón que vuela encima (techo
// de malla), un mapache que mete la mano y abre el pestillo (malla de acero y mosquetón) y, al anochecer, la puerta de
// la caseta que se queda abierta (puerta automática). Los objetos y depredadores nuevos están en src/motor/gallinas.ts.
import { Idea } from "../motor/idea";

const FONDO: [number, number] = [0.25, -1]; // junto a la valla del fondo (el zorro escarba por fuera)
const PUERTA: [number, number] = [0.8, -1]; // la puerta del corral con su pestillo
const CASETA: [number, number] = [-0.71, -0.31]; // la puerta de la caseta
const DENTRO: [number, number] = [-0.75, -0.95]; // dentro de la caseta

export const IDEA: Idea = {
  titulo: "Nunca dejes a tus gallinas sin protección",
  subir: "Nunca dejes a tus gallinas sin protección 🐔🦊",
  tags: "#gallinas, #gallinero, #granja, #animales, #shorts",
  animal: "gallina",
  cuantos: 4,
  recinto: "gallinero",
  lugar: "jardin",
  musica: "curioso",
  clave: ["protección", "puerta", "zorro", "escarba", "entierras", "treinta", "halcón", "techo", "mapache", "rompe", "acero", "pestillo", "mosquetón", "abierta", "automática"],
  momentos: [
    // gancho: las gallinas picotean tranquilas, cerca
    { en: ["nunca", 1], animales: "sueltos", accion: "comer", camara: "detalle", donde: [0, 0.4] },
    { en: ["puerta", 1], insignia: { texto: "¿la puerta?" } },
    // lo mínimo: un corral con valla
    { en: "corral", pon: "corral-tela", donde: [0, 0], armar: true, camara: "general" },
    { en: "salvo", insignia: { texto: "¿a salvo?" } },
    // 1. el zorro escarba por debajo → malla enterrada
    { en: ["noche", 1], noche: true, animales: "punto", donde: [-0.45, 0.75], accion: "nada" },
    { en: "zorro", pon: "zorro", donde: FONDO, camara: "detalle" },
    { en: "escarba", problema: "alerta", donde: [0.25, -0.6], insignia: { texto: "escarba", mal: true } },
    { en: "debajo", animales: "monton", donde: [-0.5, 0.85], accion: "temblar" },
    { en: "entierras", pon: "malla-enterrada", donde: [0, 0], armar: true, camara: "medio" },
    { en: "treinta", marca: "30 cm" },
    { en: ["eso es", 1], nombre: "la barrera enterrada", quita: "zorro", noche: false, animales: "sueltos", accion: "comer", insignia: { texto: "no pasa", bien: true } },
    // 2. el halcón desde el cielo → techo de malla
    { en: "cielo", pon: "halcon", donde: [0, 0.2], camara: "medio" },
    { en: "halcón", problema: "miedo", donde: [0.3, 0.5] },
    { en: "libre", insignia: { texto: "al aire libre", mal: true } },
    { en: "cubres", pon: "techo-malla", donde: [0, 0], camara: "general", animales: "sueltos", accion: "nada" },
    { en: ["eso es", 2], nombre: "el techo protector", quita: "halcon", accion: "comer", insignia: { texto: "desde arriba", bien: true } },
    // 3. el mapache mete la mano por la tela → malla de acero
    { en: ["mapache", 1], pon: "mapache", donde: PUERTA, camara: "detalle", accion: "nada", problema: "alerta" },
    { en: "rompe", animales: "rincon", donde: [-0.4, 1], accion: "temblar" },
    { en: "tela", insignia: { texto: "tela de gallinero", mal: true } },
    { en: "cambias", quita: "corral-tela", pon: "corral-acero", donde: [0, 0], camara: "medio" },
    { en: "pequeño", marca: "1,3 cm" },
    { en: ["eso es", 3], nombre: "la malla de acero", animales: "punto", donde: [-0.5, 0.6], accion: "comer", insignia: { texto: "no entra", bien: true } },
    // 4. el mapache abre el pestillo → mosquetón
    { en: ["mapache", 2], camara: "detalle", donde: PUERTA },
    { en: "pestillo", problema: "alerta", donde: PUERTA, camara: "detalle", insignia: { texto: "pestillo sencillo", mal: true } },
    { en: "mosquetón", pon: "mosqueton", donde: PUERTA, camara: "detalle" },
    { en: ["eso es", 4], nombre: "el cierre doble", quita: "mapache", insignia: { texto: "cerrado", bien: true } },
    // el remate: la puerta de la caseta abierta al anochecer → puerta automática
    { en: ["error", 2], animales: "punto", donde: [0.2, -0.2], accion: "nada", camara: "medio" },
    { en: "abierta", camara: "detalle", donde: CASETA, problema: "alerta", insignia: { texto: "puerta abierta", mal: true } },
    { en: "anochecer", noche: true },
    { en: "ciérrala", animales: "monton", donde: DENTRO, accion: "dormir" },
    { en: "automática", pon: "puerta-auto", donde: CASETA, camara: "detalle" },
    { en: "sol", insignia: { texto: "se cierra sola", bien: true } },
    // cierre
    { en: "proteges", noche: false, animales: "sueltos", accion: "contento", camara: "medio" },
    { en: "recuerda", camara: "general" },
  ],
};
