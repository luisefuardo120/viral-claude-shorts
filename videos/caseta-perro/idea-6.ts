// Idea propia 6. Guion: Guiones/6 - La puerta de la caseta de tu perro NO va en el medio.txt
// Como el short del hámster: la caseta se arma pieza a pieza, casi todo se ve por DENTRO (caseta abierta por un lado)
// y el perro hace algo en cada frase: tiembla con el frío, se moja con la lluvia, se levanta, gira y se tumba, se acurruca.
import { Idea } from "../motor/idea";

export const IDEA: Idea = {
  titulo: "La puerta de la caseta de tu perro NO va en el medio",
  subir: "La puerta de la caseta de tu perro NO va en el medio 🐶",
  tags: "#perros #caseta #mascotas #cuidadoanimal #shorts",
  animal: "perro",
  cuantos: 1,
  recinto: "ninguno",
  lugar: "jardin",
  musica: "curioso",
  clave: ["medio", "nunca", "frío", "húmedo", "enorme", "viento", "lluvia", "mantas", "congelan", "paja"],
  momentos: [
    // gancho: la caseta buena se arma delante del perro
    { en: "puerta", pon: "caseta-solapa", armar: true, donde: [0, -0.45], uno: { donde: [0.6, 0.4], accion: "contento" } },
    { en: "nunca", problema: "alerta", donde: [0.6, 0.4], insignia: { texto: "¿qué no poner?" } },
    // lo mínimo: una caja de madera en el suelo
    { en: "fuera", quita: "caseta-solapa", uno: { donde: [0.6, 0.4], accion: "dormir" }, camara: "general" },
    { en: "caja", pon: "caseta-suelo", armar: true, donde: [0, -0.45] },
    // 1. el suelo frío y húmedo
    { en: "frío", problema: "frio", donde: [0.6, 0.4], uno: { accion: "temblar" }, camara: "detalle", insignia: { texto: "suelo frío", mal: true } },
    { en: "húmedo", problema: "agua", donde: [0.6, 0.4], uno: { accion: "mojado" }, insignia: { texto: "humedad", mal: true } },
    { en: "patas", quita: "caseta-suelo", pon: "caseta-patas", donde: [0, -0.45], uno: { accion: "nada" } },
    { en: ["eso es", 1], nombre: "el suelo elevado", uno: { accion: "contento" }, insignia: { texto: "suelo seco", bien: true } },
    // 2. demasiado grande: por dentro, el perro tiembla en un espacio enorme
    { en: "enorme", quita: "caseta-patas", pon: "caseta-grande-corte", donde: [0, -0.45] },
    { en: "cuerpo", animales: "punto", donde: [0.12, -0.5], alto: 0.4, accion: "temblar", uno: { vuelve: true }, camara: "lado", medida: { texto: "enorme", de: [-0.62, 0.3], a: [0.62, 0.3], alto: 0.05 }, insignia: { texto: "no se calienta", mal: true } },
    { en: "calentarla", problema: "frio", donde: [0.12, -0.5] },
    { en: "haces", quita: "caseta-grande-corte", pon: "caseta-justa-corte", donde: [0, -0.45], accion: "nada", camara: "lado" },
    { en: "levantarse", animales: "punto", donde: [0.05, -0.45], alto: 0.4, accion: "contento", camara: "lado" },
    { en: "girar", animales: "punto", donde: [-0.12, -0.55], alto: 0.4, accion: "nada", camara: "lado" },
    { en: "tumbarse", accion: "dormir" },
    { en: ["eso es", 2], nombre: "la talla justa", medida: { texto: "a su medida", de: [-0.42, 0.08], a: [0.42, 0.08], alto: 0.05 }, insignia: { texto: "se calienta", bien: true } },
    // 3. la puerta en el medio: el viento y la lluvia entran directos
    { en: ["medio", 2], problema: "alerta", donde: [0, -0.1], camara: "lado" },
    { en: "viento", accion: "temblar", problema: "frio", donde: [-0.05, -0.3], camara: "lado", insignia: { texto: "viento", mal: true } },
    { en: "lluvia", accion: "mojado", problema: "agua", donde: [-0.05, -0.3], camara: "lado", insignia: { texto: "lluvia", mal: true } },
    { en: "mueves", quita: "caseta-justa-corte", pon: "caseta-corte", donde: [0, -0.45], accion: "nada", camara: "lado" },
    { en: "acurruca", animales: "punto", donde: [0.22, -0.62], alto: 0.4, accion: "dormir", camara: "lado", insignia: { texto: "rincón protegido", bien: true } },
    { en: ["eso es", 3], nombre: "la puerta desplazada" },
    // 4. en invierno: la corriente; la solapa
    { en: "invierno", noche: true, problema: "frio", donde: [-0.3, 0.1], camara: "lado", accion: "temblar", insignia: { texto: "corriente", mal: true } },
    { en: "cortina", quita: "caseta-corte", pon: "caseta-corte-solapa", donde: [0, -0.45], accion: "dormir", camara: "lado" },
    { en: ["eso es", 4], nombre: "la solapa", noche: false, insignia: { texto: "sin corriente", bien: true } },
    // el premio: mantas no, paja sí
    { en: ["dentro", 2], quita: "caseta-corte-solapa", pon: "caseta-solapa", donde: [0, -0.45], animales: "punto", alto: 0, accion: "nada", camara: "general" },
    { en: "mantas", pon: "manta", donde: [0.55, 0.75], problema: "alerta", camara: "detalle", insignia: { texto: "mantas", mal: true } },
    { en: "congelan", problema: "frio", donde: [0.55, 0.75], insignia: { texto: "se congelan", mal: true } },
    { en: "paja", quita: "manta", pon: "paja", donde: [0.45, 0.75], tam: 0.45, insignia: { texto: "paja", bien: true } },
    { en: "aísla", animales: "punto", donde: [0.45, 0.75], accion: "dormir" },
    { en: "abajo", accion: "contento" },
    { en: "recuerda", camara: "general" },
  ],
};
