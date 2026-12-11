// Idea propia 7. Guion: Guiones/7 - Nunca laves el filtro de tu pecera bajo el grifo.txt
// El betta en su pecera; a la derecha del mueble, una encimera con fregadero (objetos de fuera con donde FUERA y la
// cámara con «alto»). El filtro: sucio → con bacterias (puntos verdes) → nuevo (veneno, el pez boquea) → por partes.
// Objetos nuevos: src/motor/pecera.ts.
import { Idea } from "../motor/idea";

const FILTRO: [number, number] = [0.85, -1];
const FUERA: [number, number] = [2.4, 0]; // la encimera, a la derecha del acuario
const ALTO = 2.55;
const FREG: [number, number] = [2.16, 0]; // el fregadero (para la cámara)
const CUBOD: [number, number] = [2.48, 0.1]; // el cubo (para la cámara) // a qué altura mira la cámara en la encimera

export const IDEA: Idea = {
  titulo: "Nunca laves el filtro de tu pecera bajo el grifo",
  subir: "Nunca laves el filtro de tu pecera bajo el grifo 🐟💧",
  tags: "#peces, #pecera, #acuario, #betta, #mascotas, #shorts",
  animal: "pez",
  cuantos: 1,
  recinto: "acuario",
  lugar: "casa",
  musica: "curioso",
  clave: ["grifo", "esponja", "suciedad", "bacterias", "veneno", "frotas", "cubo", "vieja", "boquea", "parte", "cloro", "branquias", "acondicionador", "fría", "temperatura", "cuarto"],
  momentos: [
    // gancho: la esponja del filtro bajo el grifo, las bacterias se van por el desagüe
    { en: ["nunca", 1], pon: "encimera", donde: FUERA, camara: "detalle", alto: ALTO },
    { en: ["nunca", 1], pon: "esponja-grifo", donde: FUERA, camara: "detalle", alto: ALTO },
    { en: ["nunca", 1], pon: "chorro", donde: FUERA, camara: "detalle", alto: ALTO },
    { en: ["nunca", 1], camara: "detalle", donde: FREG, alto: ALTO },
    { en: "semana", insignia: { texto: "¿cuánta agua?" } },
    // lo mínimo: pecera con filtro
    { en: ["pez", 1], quita: "chorro", camara: "general" },
    { en: ["filtro", 2], pon: "filtro", donde: FILTRO, quita: "esponja-grifo" },
    // 1. la esponja sucia; dentro viven las bacterias buenas; bajo el grifo se van → cubo con agua de la pecera
    { en: "esponja", quita: "filtro", pon: "filtro-sucio", donde: FILTRO, camara: "detalle" },
    { en: "sale", problema: "sucio", donde: FILTRO, insignia: { texto: "casi no filtra", mal: true } },
    { en: "bacterias", quita: "filtro-sucio", pon: "filtro-bacterias", donde: FILTRO, camara: "detalle" },
    { en: ["veneno", 1], insignia: { texto: "bacterias buenas", bien: true } },
    { en: "frotas", pon: "esponja-grifo", donde: FUERA },
    { en: "frotas", camara: "detalle", donde: FREG, alto: ALTO },
    { en: ["grifo", 2], pon: "chorro", donde: FUERA },
    { en: ["grifo", 2], camara: "detalle", donde: FREG, alto: ALTO },
    { en: "delante", insignia: { texto: "sin bacterias", mal: true } },
    { en: "cubo", quita: "chorro", pon: "cubo", donde: FUERA },
    { en: "cubo", camara: "detalle", donde: CUBOD, alto: ALTO },
    { en: "propia", quita: "esponja-grifo", pon: "esponja-cubo", donde: FUERA },
    { en: "propia", camara: "detalle", donde: CUBOD, alto: ALTO },
    { en: ["eso es", 1], nombre: "el enjuague suave", insignia: { texto: "bacterias a salvo", bien: true } },
    // 2. cambiar la esponja entera: sin bacterias, veneno; el pez boquea arriba → cambiar solo una parte
    { en: "vieja", camara: "detalle", donde: FILTRO },
    { en: ["cambias", 1], quita: "filtro-bacterias", pon: "filtro-nuevo", donde: FILTRO, camara: "detalle" },
    { en: ["veneno", 2], pon: "agua-turbia", donde: [0, 0], camara: "medio" },
    { en: "boquea", uno: { donde: [0, 0.2], accion: "contento" }, problema: "alerta", donde: [0, 0.2], insignia: { texto: "veneno", mal: true } },
    { en: "parte", quita: "filtro-nuevo", pon: "filtro-partes", donde: FILTRO, camara: "detalle", uno: { vuelve: true, accion: "nada" } },
    { en: "vez", quita: "agua-turbia" },
    { en: ["eso es", 2], nombre: "el cambio por partes", insignia: { texto: "bacterias vivas", bien: true } },
    // 3. el agua del grifo trae cloro → anticloro
    { en: ["grifo", 3], pon: "chorro", donde: FUERA, quita: "esponja-cubo", camara: "detalle", alto: ALTO },
    { en: "cloro", marca: "cloro" },
    { en: "branquias", quita: "chorro", problema: "dolor", donde: [0, 0], camara: "cerca", insignia: { texto: "branquias", mal: true } },
    { en: "acondicionador", pon: "acondicionador", donde: FUERA },
    { en: "acondicionador", camara: "detalle", donde: CUBOD, alto: ALTO },
    { en: ["eso es", 3], nombre: "el anticloro", insignia: { texto: "sin cloro", bien: true } },
    // 4. agua fría: el pez quieto en el fondo → igualar la temperatura
    { en: "fría", quita: "acondicionador", problema: "frio", donde: [0, 0.3], camara: "medio" },
    { en: "quieto", animales: "rincon", donde: [-0.3, 0.6], accion: "dormir" },
    { en: "temperatura", pon: "termo-cubo", donde: FUERA },
    { en: "temperatura", camara: "detalle", donde: CUBOD, alto: ALTO },
    { en: ["eso es", 4], nombre: "el agua templada", animales: "sueltos", accion: "nada", insignia: { texto: "misma temperatura", bien: true } },
    // el premio: un cuarto cada semana
    { en: "cuarto", marca: "¼ cada semana", camara: "general", medida: { texto: "¼", de: [-1.1, 1], a: [-1.1, 1], alto: 1.85, alto2: 2.45 } },
    { en: "golpe", insignia: { texto: "nunca toda", mal: true } },
    { en: "abajo", accion: "contento" },
    { en: "recuerda", camara: "general", accion: "nada" },
  ],
};
