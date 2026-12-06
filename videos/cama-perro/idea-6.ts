// Idea propia 6. Guion: Guiones/6 - Nunca le des a tu perro una sola cama.txt
// Como el short del hámster: en cada frase el perro hace lo que dice la voz, y el salón se va llenando de camas
// (refugio al fondo, la social delante, la elevada de verano, la nido de invierno y, al final, la de espuma).
import { Idea } from "../motor/idea";

// sitios de cada cama (de -1 a 1)
const REFUGIO: [number, number] = [-0.65, -0.55];
const SOCIAL: [number, number] = [0.62, 0.55];
const ELEVADA: [number, number] = [0.6, -0.6];
const NIDO: [number, number] = [-0.6, 0.5];
const ESPUMA: [number, number] = [0, 0.78];

export const IDEA: Idea = {
  titulo: "Nunca le des a tu perro una sola cama",
  subir: "Nunca le des a tu perro una sola cama 🐶🛏️",
  tags: "#perros #camaperro #mascotas #cuidadoanimal #shorts",
  animal: "perro",
  cuantos: 1,
  recinto: "ninguno",
  lugar: "casa",
  musica: "tranquilo",
  clave: ["nunca", "sola", "suelo", "manada", "segunda", "ruido", "refugio", "verano", "invierno", "mayor", "espuma"],
  momentos: [
    // gancho: dos camas se arman delante del perro
    { en: "nunca", pon: "cama-elevada", armar: true, donde: [-0.5, -0.6], uno: { donde: [0.05, 0.6], accion: "contento" } },
    { en: "sola", pon: "cama-nido", armar: true, donde: [0.5, -0.55] },
    { en: ["mayor", 1], problema: "alerta", donde: [0.05, 0.6], insignia: { texto: "¿cuál de mayor?" } },
    // lo mínimo: una cama en un rincón
    { en: "tiene", quita: "cama-elevada", camara: "general" },
    { en: ["rincón", 1], quita: "cama-nido", pon: "cama-perro", donde: REFUGIO },
    { en: "dormir", animales: "punto", donde: REFUGIO, alto: 0.2, accion: "dormir", uno: { vuelve: true } },
    // 1. se va a tus pies: la cama social
    { en: "salón", accion: "nada" },
    { en: "deja", animales: "punto", donde: [0.05, 0.7], alto: 0 },
    { en: "suelo", accion: "dormir", camara: "detalle", insignia: { texto: "suelo", mal: true } },
    { en: "pies", problema: "corazon", donde: [0.05, 0.7], insignia: { texto: "cerca de ti", bien: true } },
    { en: "manada", problema: "corazon", donde: [0.05, 0.7] },
    { en: "segunda", pon: "cama-social", armar: true, donde: SOCIAL, accion: "nada", camara: "general" },
    { en: "tiempo", animales: "punto", donde: SOCIAL, alto: 0.2, accion: "dormir" },
    { en: ["eso es", 1], nombre: "la cama social", insignia: { texto: "con su familia", bien: true } },
    // 2. visitas y ruido: el refugio
    { en: "visitas", problema: "ruido", donde: SOCIAL, accion: "temblar", camara: "detalle" },
    { en: "agobia", insignia: { texto: "no descansa", mal: true } },
    { en: "primera", animales: "punto", donde: REFUGIO, alto: 0.2, accion: "nada", camara: "general" },
    { en: ["rincón", 2], accion: "dormir" },
    { en: "paso", problema: "sueno", donde: REFUGIO },
    { en: ["eso es", 2], nombre: "su refugio", insignia: { texto: "tranquilo", bien: true } },
    // 3. verano: la cama elevada
    { en: "verano", animales: "punto", donde: [0, 0.6], alto: 0, accion: "nada", problema: "calor" },
    { en: "tumba", accion: "dormir", problema: "calor", donde: [0, 0.6], camara: "detalle", insignia: { texto: "calor", mal: true } },
    { en: "elevada", pon: "cama-elevada", armar: true, donde: ELEVADA, accion: "nada", camara: "general" },
    { en: "aire", animales: "punto", donde: ELEVADA, alto: 0.47, accion: "dormir", medida: { texto: "aire", de: [0.91, -0.3], a: [0.91, -0.3], alto: 0, alto2: 0.42 } },
    { en: ["eso es", 3], nombre: "la cama de verano", insignia: { texto: "fresquito", bien: true } },
    // 4. invierno: la cama nido
    { en: "invierno", noche: true, animales: "punto", donde: [-0.05, 0.65], alto: 0, accion: "temblar", problema: "frio", insignia: { texto: "frío", mal: true } },
    { en: "bola", camara: "detalle" },
    { en: "bordes", pon: "cama-nido", armar: true, donde: NIDO, camara: "general" },
    { en: "acurruca", animales: "punto", donde: NIDO, alto: 0.15, accion: "dormir" },
    { en: "calor", insignia: { texto: "calentito", bien: true } },
    { en: ["eso es", 4], nombre: "la cama nido" },
    // el premio: de mayor, espuma firme
    { en: ["mayor", 2], noche: false, animales: "punto", donde: [0, 0.1], alto: 0, accion: "nada", problema: "dolor" },
    { en: "espuma", pon: "cama-espuma", armar: true, donde: ESPUMA, tam: 0.8 },
    { en: "bajita", animales: "punto", donde: ESPUMA, alto: 0.3, accion: "dormir" },
    { en: "articulaciones", insignia: { texto: "articulaciones", bien: true } },
    { en: "abajo", accion: "contento" },
    { en: "recuerda", camara: "general" },
  ],
};
