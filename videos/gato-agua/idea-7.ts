// Idea propia 7. Guion: Guiones/7 - Tu gato vive con sed y no lo sabes.txt
// El gato hace lo que dice cada frase: come y no toca el agua pegada a su comida, bebe cuando la separas, se aparta del
// cuenco hondo (bigotes), bebe del ancho, prefiere la fuente que corre, y al final hay cuencos por toda la casa.
import { Idea } from "../motor/idea";

const COMIDA: [number, number] = [-0.55, -0.5];
const JUNTO: [number, number] = [-0.25, -0.5];   // el agua pegada a la comida
const ESTACION: [number, number] = [0.5, -0.45]; // el agua separada (cuenco hondo → ancho → fuente)
const RINCON: [number, number] = [-0.45, 0.65];
const CUENCO2: [number, number] = [-0.7, 0.45];
const CUENCO3: [number, number] = [0.2, 0.8];

export const IDEA: Idea = {
  titulo: "Tu gato vive con sed y no lo sabes",
  subir: "Tu gato vive con sed… y no lo sabes 🐱💧",
  tags: "#gatos #gato #mascotas #cuidadoanimal #shorts",
  animal: "gato",
  cuantos: 1,
  recinto: "ninguno",
  lugar: "casa",
  fondo: "salon2.jpg",   // copia en videos/gato-agua/fondo-salon.jpg → public/fondos/salon2.jpg,
  musica: "curioso",
  clave: ["sed", "pegado", "sucia", "hondo", "bigotes", "ancho", "quieta", "fuente", "rincón", "varios", "húmeda", "ochenta"],
  momentos: [
    // gancho: el gato con sed
    { en: ["tu", 1], animales: "punto", donde: [0.05, 0.35], accion: "nada", camara: "detalle", problema: "calor" },
    { en: "ayuda", insignia: { texto: "¿bebe poco?" } },
    // lo mínimo: comida y un cuenco de agua pegado
    { en: ["tiene", 1], pon: "comedero", donde: COMIDA, camara: "medio" },
    { en: ["cuenco", 1], pon: "cuenco-hondo", donde: JUNTO },
    // 1. agua pegada a la comida: no la toca
    { en: ["comida", 1], animales: "punto", donde: [-0.45, -0.2], accion: "comer", camara: "cerca" },
    { en: "toca", problema: "alerta", donde: JUNTO, insignia: { texto: "no bebe", mal: true } },
    { en: "sucia", problema: "sucio", donde: JUNTO },
    { en: "separas", quita: "cuenco-hondo", pon: "cuenco-hondo", donde: ESTACION, accion: "nada", camara: "medio" },
    { en: "pasos", animales: "punto", donde: [0.42, -0.2], accion: "beber", medida: { texto: "a unos pasos", de: [-0.4, -0.15], a: [0.4, -0.15], alto: 0.05 } },
    { en: ["eso es", 1], nombre: "la estación de agua", insignia: { texto: "lejos de la comida", bien: true } },
    // 2. cuenco hondo: los bigotes rozan
    { en: "hondo", camara: "detalle", donde: ESTACION },
    { en: "bigotes", problema: "dolor", donde: ESTACION, insignia: { texto: "bigotes", mal: true } },
    { en: "molesta", accion: "nada", animales: "punto", donde: [0.25, -0.05] },
    { en: "ancho", quita: "cuenco-hondo", pon: "cuenco-ancho", donde: ESTACION, camara: "medio" },
    { en: "cristal", animales: "punto", donde: [0.42, -0.15], accion: "beber" },
    { en: ["eso es", 2], nombre: "el cuenco ancho", insignia: { texto: "bigotes libres", bien: true } },
    // 3. agua quieta: la fuente
    { en: "quieta", problema: "sueno", donde: ESTACION, insignia: { texto: "agua quieta", mal: true } },
    { en: "mueve", animales: "punto", donde: [0.1, 0.1], accion: "nada" },
    { en: ["fuente", 1], quita: "cuenco-ancho", pon: "fuente-gato", donde: ESTACION, camara: "medio" },
    { en: "corre", animales: "punto", donde: [0.42, -0.12], accion: "beber", camara: "detalle" },
    { en: ["eso es", 3], nombre: "la fuente", insignia: { texto: "agua fresca", bien: true } },
    // 4. agua solo en un sitio: cuencos por la casa
    { en: "rincón", animales: "punto", donde: RINCON, accion: "nada", camara: "general" },
    { en: "allí", problema: "alerta", donde: RINCON, insignia: { texto: "lejos del agua", mal: true } },
    { en: "varios", pon: "cuenco-agua", donde: CUENCO2, camara: "medio" },
    { en: "cuencos", pon: "cuenco-ancho", donde: CUENCO3 },
    { en: "arenero", pon: "arenero", donde: [0.75, 0.42], camara: "medio", insignia: { texto: "lejos del arenero", bien: true } },
    { en: ["eso es", 4], nombre: "la ruta del agua", animales: "punto", donde: [-0.6, 0.62], accion: "beber" },
    // el premio: comida húmeda
    { en: ["truco", 2], animales: "punto", donde: [-0.35, -0.2], accion: "nada", camara: "medio" },
    { en: ["comida", 3], quita: "comedero", pon: "comida-humeda", donde: COMIDA },
    { en: "húmeda", animales: "punto", donde: [-0.45, -0.2], accion: "comer", camara: "cerca" },
    { en: "ochenta", marca: "80 % agua", insignia: { texto: "80 % agua", bien: true } },
    { en: "abajo", accion: "contento" },
    { en: "recuerda", camara: "general" },
  ],
};
