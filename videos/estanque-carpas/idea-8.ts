// Idea propia 8. Guion: Guiones/8 - Nunca llenes tu estanque con un solo tipo de pez.txt
// Estanque en el jardín, cortado por delante para ver sus pisos. Empieza con carpas herbívoras (el animal); cada «así que»
// añade una carpa que come en su piso (plateada arriba, cabezona en medio, común en el fondo) y quita su problema
// (algas, bichitos, restos). Al final, la caseta de patos. Recinto, carpa y objetos nuevos: src/motor/estanque.ts.
import { Idea } from "../motor/idea";

const SACOS: [number, number] = [-0.6, -1.6]; // en la orilla de atrás
const MEDIO: [number, number] = [0.2, 0];

export const IDEA: Idea = {
  titulo: "Nunca llenes tu estanque con un solo tipo de pez",
  subir: "Nunca llenes tu estanque con un solo tipo de pez 🐟🦆",
  tags: "#peces, #estanque, #carpas, #granja, #patos, #shorts",
  animal: "carpa",
  cuantos: 3,
  recinto: "estanque",
  lugar: "jardin",
  musica: "curioso",
  clave: ["solo", "patos", "pienso", "dineral", "hierba", "gratis", "algas", "plateada", "arriba", "bichitos", "cabezona", "bocaza", "pudren", "fondo", "común", "barro", "caseta", "caracoles"],
  momentos: [
    // gancho: el estanque con un solo tipo de pez
    { en: ["nunca", 1], animales: "sueltos", accion: "nada", camara: "medio", donde: [0, 0.2] },
    { en: ["patos", 1], insignia: { texto: "¿el truco?" } },
    // lo mínimo: un estanque con carpas
    { en: ["estanque", 2], camara: "general" },
    // 1. el pienso cuesta un dineral → carpa herbívora con la hierba de la orilla
    { en: "sacos", pon: "sacos", donde: SACOS, camara: "detalle", alto: 3.1 },
    { en: "dineral", insignia: { texto: "pienso caro", mal: true } },
    { en: "hierba", pon: "hierba", donde: [-0.4, 0.2], camara: "medio" },
    { en: "orilla", animales: "punto", donde: [-0.5, 0.3], accion: "contento" },
    { en: "gratis", quita: "sacos", insignia: { texto: "comida gratis", bien: true } },
    { en: ["eso es", 1], nombre: "la carpa herbívora", accion: "comer" },
    // 2. su caca abona el agua y salen algas → carpa plateada (arriba)
    { en: ["caca", 1], quita: "hierba", animales: "sueltos", accion: "nada", problema: "sucio", donde: [0, 0.3] },
    { en: ["algas", 1], pon: "algas", donde: [0, 0], camara: "general", insignia: { texto: "agua verde", mal: true } },
    { en: ["plateada", 1], pon: "carpa-plateada", donde: [0, 0], camara: "medio" },
    { en: "filtra", quita: "algas" },
    { en: ["eso es", 2], nombre: "la carpa plateada", marca: "arriba", insignia: { texto: "come arriba", bien: true } },
    // 3. las algas dan bichitos → cabezona (en medio)
    { en: ["pero", 3], animales: "rincon", donde: [-1, -1] },   // las herbívoras se apartan para que se vean la cabezona y los bichitos
    { en: "bichitos", pon: "bichitos", donde: MEDIO, camara: "detalle", alto: 1.25 },
    { en: "diminutos", problema: "alerta", donde: MEDIO },
    { en: ["cabezona", 1], pon: "carpa-cabezona", donde: [0, 0], camara: "detalle", alto: 1.25 },
    { en: "traga", quita: "bichitos" },
    { en: ["eso es", 3], nombre: "la cabezona", marca: "en medio", insignia: { texto: "come en medio", bien: true } },
    // 4. los restos se pudren en el fondo → carpa común
    { en: "restos", pon: "restos", donde: [0, 0.3], animales: "sueltos" },
    { en: "pudren", problema: "olor", donde: [0, 0.4], insignia: { texto: "se pudre", mal: true } },
    { en: ["común", 1], pon: "carpa-comun", donde: [0, 0.3] },
    { en: "devuelve", quita: "restos" },
    { en: ["eso es", 4], nombre: "la carpa común", marca: "en el fondo", insignia: { texto: "limpia el fondo", bien: true } },
    // el truco: la caseta de patos encima del agua
    { en: ["truco", 2], camara: "general" },
    { en: "caseta", pon: "caseta-patos", donde: [0.45, -0.45], armar: true, camara: "medio" },
    { en: ["abona", 2], insignia: { texto: "abono gratis", bien: true } },
    { en: "mosquito", insignia: { texto: "sin mosquitos", bien: true } },
    { en: "abajo", accion: "contento" },
    { en: "recuerda", camara: "general", accion: "nada" },
  ],
};
