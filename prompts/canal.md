# Canal @curiosferagfx: la fórmula

Sacada del análisis de noviembre de 2026 (canales en español @hecho.aproposito y @XEngineeringXE, y @zackdfilms en inglés). Úsala para elegir el tema, escribir el guion y publicar cada video.

## Estrategia principal (desde diciembre 2026): éxitos en inglés → versión en español

Los Shorts en inglés con millones de vistas son temas comprobados; en español, las versiones bien hechas también explotan
(periquito «Lo que ves en su plato NO es comida»: 3,7 M; serpiente «El escondite NO va en un solo lado»: 1,8 M).
1. Cada semana: buscar en NexLev Shorts en inglés de los últimos 30 días con más de 1 M de vistas en nuestros temas
   (ingeniería cotidiana «NO está de adorno», mascotas/animales «NUNCA hagas X», construcción «de hoyo a…»).
2. Comprobar si ya existen en español y cuánto han hecho: solo elegir los que tienen hueco (versión en español floja o ninguna).
3. Lista corta al usuario (vistas en inglés, mejor versión en español, recomendación). Él elige.
4. Guion PROPIO con la fórmula del tema (no traducir palabra por palabra, no copiar planos: YouTube castiga el contenido
   reutilizado), dibujos propios, datos verdaderos con fuentes (en mascotas, fuentes veterinarias). Velocidad: gana el primero.
5. Mantener la identidad de Curiosfera: alternar ingeniería cotidiana y animales, siempre con la idea «nada está puesto porque sí».
Las 5 ideas de la plantilla de animales ya están quemadas en español (12–38 mil): no repetirlas.

## Tema
- Algo que todo el mundo **ve** y nadie entiende: un objeto o detalle de la calle, la carretera, el tren, el avión o el barco ("el cable en zigzag", "las piedras de la rampa", "las piezas con patas del rompeolas"). Son los que pasan del millón.
- Nada de curiosidades generales (animales, cuerpo, historia): ahí compite Zack D. Films, que YouTube dobla al español.
- Antes de elegir, comprobar que @hecho.aproposito no lo ha hecho ya.

## Guion (45–60 s, 130–200 palabras)
- Gancho: la pregunta, tal cual.
- Cadena: problema → "entonces" (solución) → "eso es X" (el nombre) → "pero…" (otro problema) → giro final.
- Cierre: vuelve a la pregunta del principio (invita a verlo otra vez).
- Una cifra sorprendente y comprobable, si la hay. Nada sin comprobar.

## Imagen
- **CAMBIO (13-dic-2026): el formato del canal ahora es «En este pueblo…»** (skill `in-this-town`, instalado en
  `~/.claude/skills/in-this-town`), con la voz de ai33 en español, subtítulos y rótulos en español y la marca
  @curiosferagfx. El usuario pidió olvidar la plantilla de las gallinas. Cómo se hace: `videos/pueblo-abuela/LEEME.md`
  (voz en una toma → tiempos de cada palabra → plan JSON → música del pueblo + voz → render con `--audio`).
  Entrega: título con «| Curiosfera», descripción que nombra a Curiosfera (@curiosferagfx), hashtags separados por comas.
  - Resultados: «En este pueblo, la más fuerte es la abuela» llevaba 4,2 mil vistas a las 5 horas (13-dic-2026),
    según el usuario. Buena señal: seguir con la serie y publicar seguido.
    A las 5 h 49 min: 4,6 mil vistas, 1.º de los últimos 10 vídeos del canal, **91,4 % de reproducción promedio**,
    49 «me gusta». El formato engancha: vídeos de ~25 s con remate final funcionan.
  - 16-dic-2026 (capturas de YouTube Studio): canal 51,7 mil vistas, 268 h. Abuela 16,1 mil (3 días, 93,0 %, 110 «me gusta»);
    pingüinos 7,6 mil (1 día 19 h, 72,3 %, 60); gorila 6,7 mil (19 h, **107,2 %**, 46; ya 2.º de 10).
    Lecciones: 1) el gancho debe ser el personaje sorprendente haciendo algo imposible en el primer segundo (abuela con
    500 dominadas, gorila en el garaje); el de los pingüinos abría con alguien durmiendo y metía «Soy Leo, te lo explico»
    (relleno): es el que más gente pierde. 2) **el final que vuelve al primer plano hace bucle** (gorila: empieza y acaba
    en el garaje → más del 100 %): cerrar siempre en el plano del principio. 3) 20–25 s, sin presentaciones largas.
- **Estilo fijo (pedido del usuario, 11-dic-2026): la plantilla «Shorts 3D de Animales» con nuestro parche**, como el vídeo
  `videos/gallinas-protegidas/` (casita 3D con contorno, animales que hacen lo que dice la voz, rótulos «Eso es…», insignias
  ✓/✗, subtítulos karaoke). Todos los vídeos nuevos se hacen con ella; si el tema necesita algo que no hay (un animal, un
  objeto, un depredador), se añade a la plantilla como en `src/motor/gallinas.ts` del parche. Las notas de abajo sobre la
  maqueta 3D (`styles/3d`) quedan solo como referencia de los vídeos antiguos.
- (Antiguo) Estilo maqueta del canal: `styles/3d/diorama.ts` + `theme.css` (títulos gruesos, palabra clave en verde lima, cifras en rojo, subtítulos palabra a palabra).
- Protagonista con muchas piezas pequeñas; lupas para los detalles; cámara con movimiento.
- Marca de agua @curiosferagfx (la pone `core/mix.ts`).

## Voz
- ai33, voz Fish Audio `fishaudio_5e95c590cfcb46ab927a9ec7b35a88c7`, una sola toma (~1.000–1.300 créditos).

## Publicación (YouTube Shorts, TikTok, Reels)
- Título: la pregunta + un emoji. Ej.: `¿Por qué el cable de los trenes va en zigzag? ⚡`
- Descripción: 2 frases (el misterio + la pista de la respuesta) y una pregunta al público.
- Hashtags: `#shorts` + 4–5 del tema (`#ingenieria #curiosidades #ciencia #comofunciona` + el concreto).
- Primer comentario fijado: "¿Qué tema quieres que explique en el próximo video? 👇"
- 4–5 videos por semana, separados unas horas. A las 48 h: % visto hasta el final (>70 % es bueno) y vistas.

## Mejora continua (después de cada render)
Cada video tiene que salir mejor que el anterior. Al terminar el render:
1. Mirar el video terminado escena por escena: la hoja de contactos `videos/<tema>/review/sheet.jpg` y fotogramas sueltos de `final.mp4` (con `ffmpeg -ss`).
2. Comparar con el video de referencia (el del cable del tren) y con los éxitos actuales (@stupy_doo, @hecho.aproposito).
3. Escribir en el registro de abajo qué se puede mejorar (3–5 puntos concretos: encuadre, detalle, movimiento, claridad de la explicación, ritmo) y decírselo al usuario.
4. Aplicar esas mejoras en el siguiente video; si son del estilo del canal, en `styles/3d/diorama.ts` para que lleguen a todos.

### Registro de mejoras
- **bulbo-proa:** siempre hay suelo (puerto en maqueta); espuma blanca en las crestas para que las olas se lean; las curvas de la explicación se dibujan por encima del agua.
- **eje-camion:** nada entre la cámara y el protagonista (los adornos van detrás); exagerar el movimiento clave para que se note (el eje sube 60 cm).
- **agujero-ventanilla:** fórmula "NO está de adorno"; marca de agua bajo los subtítulos; interiores con objetivo abierto (fov 50+) y llenos de detalles (paredes de dos tonos, luz ambiental, moqueta con patrón).
  - *Para el siguiente (revisión del video terminado):* 1) más color: casi todo era gris, blanco y azul pálido; cada pieza clave con su color fuerte. 2) gancho más fuerte: el primer segundo debe enseñar el objeto grande y claro, no una pared; una mano o un dedo señalándolo. 3) etiquetas sobre las piezas cuando se separan (EXTERIOR, MEDIO, INTERIOR). 4) más movimiento de cámara: acercamientos y giros en cada escena, nunca planos quietos. 5) cifras más grandes y con rebote.
- **puntos-parabrisas:** aplicado: color fuerte por pieza, gancho con el objeto grande y una mano que lo toca, etiquetas (`dioLabel`), cámara en movimiento.
  - *Para el siguiente (revisión del video terminado):* 1) demasiados planos casi iguales: 8 de 11 escenas eran el mismo frontal del parabrisas; alternar planos (general, detalle, lateral, desde dentro). 2) la mitad de abajo del encuadre era carrocería lisa: lo que explicas va en el centro y abajo también tiene que pasar algo. 3) más acción física: que las cosas se muevan de verdad (el cristal se despega y cae, el sol cruza), no solo cambios de color. 4) las etiquetas, más grandes y con flecha a la pieza. 5) el plano del sol perdía el coche: el protagonista siempre en cuadro.
- **bolita-cargador:** aplicado: planos variados (cambio de plano a mitad de escena), toda la imagen con vida (escritorio lleno), acción física (tapa que se abre, bolita que se desliza y se parte), etiquetas grandes con flecha (`dioLabel(..., true)`).
  - *Para el siguiente (revisión del video terminado):* 1) la tapa del cargador quedó flotando torcida: revisar que las piezas que se mueven encajen. 2) la etiqueta CORRIENTE se cortaba en el borde: etiquetas siempre dentro de x 120–960. 3) la escena larga del ruido (8 s) repetía casi el mismo plano: en escenas de más de 5 s, dos planos claramente distintos. 4) el plano final se veía lejano y plano: cerrar con un plano cercano del protagonista y un movimiento de cámara amplio. 5) la parte de abajo del encuadre volvió a quedar vacía (madera lisa) en los planos generales.

- **hoyo-piscina:** estilo del short del refugio (corte del terreno, obrero 2D `Toon` con gorra azul y chaleco naranja, una palabra grande de color, barra "DE HOYO ▬ PISCINA"); pasos numerados en voz y en pantalla; premio comparado con algo de casa (≈ 300 bañeras); marca de agua sutil en Lemon.
  - *Para el siguiente (revisión del video terminado):* 1) la palabra blanca sobre el agua celeste casi no se lee: subtítulo con contorno más grueso o caja oscura cuando el fondo es claro. 2) el obrero queda cortado en el borde en los planos de la piscina llena: colocarlo siempre dentro de x 120–960. 3) los tubos (paso 2) apenas se ven bajo la jaula: ocultar o atenuar el acero mientras se presentan. 4) agua que se llena sin movimiento en la superficie: añadir ondas o un chorro visible. 5) cuatro escenas seguidas con el mismo plano de la piscina llena (paso 5 → premio → pregunta): variar con un plano cenital o a ras de agua.
- **Pedido del canal (para el siguiente):** más detalle y más atmósfera de fondo: el fondo no puede ser solo casa + valla + cielo plano. Capas de profundidad (vecinos, árboles a varias distancias, montañas o ciudad lejana con niebla), cielo con degradado y nubes que se mueven, luz de hora del día (sol bajo, sombras largas), vida en el fondo (pájaros, ropa tendida, perro, coche que pasa) y detalles en el suelo (flores, piedras, macetas, herramientas). La casa, una mansión (dos plantas, columnas, ventanales, terraza, tejado con varios cuerpos, palmeras o setos recortados, farolas, camino de piedra): que se vea rico en elementos.
- **hoyo-rio:** río en anillo (formas con `ExtrudeGeometry` sobre medio rectángulo redondeado, cortado por el frente), anillo marrón visible desde el segundo 0, plano cenital, flotador que gira con la corriente, chorros con partículas, premio en dinero.
  - *Para el siguiente (revisión del video terminado):* 1) los planos cenitales dejaban la parte de abajo vacía (cielo azul bajo el corte): desde arriba, encuadrar solo el terreno. 2) etiquetas al borde (BOMBA, SIN FRENAR): comprobarlas en el storyboard después de cada ajuste. 3) el fondo seguía pobre (casa sencilla, cielo plano): mansión y atmósfera (ver pedido del canal). 4) el obrero en el hoyo se veía pequeño en el gancho: primer plano más cerca del protagonista. 5) 43 s: guion más corto (≤ 110 palabras) para quedar cerca de 35 s.
- **hoyo-torre:** primer video con el estilo de tinta (`styles/3d/ink.ts`: materiales toon, contorno, luz cálida en bordes, texturas pintadas, agua pintada, destellos, bruma configurable con `inkLights(w, 'sunset', [cerca, lejos])`), escenario a escala real (1 m = 1 unidad), corte hasta la roca, gente subiendo, barco que choca.
  - *Para el siguiente (revisión del video terminado):* 1) etiquetas que chocan con el título (700 PERSONAS, ¿SUBIRÍAS?): las etiquetas nunca por encima de y ≈ 600 px en pantalla; comprobarlo en el storyboard a tamaño real, no en la hoja (la hoja tiñe los colores). 2) el barco del premio casi no se ve: el momento clave necesita un plano cerrado del choque. 3) "10 TONELADAS" cortado al borde. 4) la gente arriba se ve diminuta en los planos generales: un primer plano de la gente a salvo. 5) los planos del problema con las patas gigantes tapan media pantalla: cámara más lejos.
- **dubai-desierto:** primer Short largo (2:31) con la estructura "Imagina que…" (plan de 4 piezas, tablero, etiqueta de progreso arriba, muro a mitad, precio honesto, remate), low-poly pulido sin tinta, 26 escenas; render 22 min.
  - *Para el siguiente (revisión del video terminado):* 1) varias escenas de "laboratorio" (tablero, desalinizadora, granos) sobre fondo liso azul: darles un escenario (sala de control, lupa sobre la arena) para que no parezcan vacías. 2) los tubos de frío y los paneles solares se leen mal a tamaño móvil: planos más cerrados. 3) el paso apaga → máquina no tiene corte visible (es continuo a propósito, pero el control lo marca): meter un destello o cambio de plano. 4) el obrero desaparece en la mitad del video: que vuelva en cada pieza (es "tú"). 5) medir retención por minuto en YouTube Studio para ver dónde se cae en un video de 2,5 min.
- **cama-perro:** plantilla de animales; el salón se va llenando de camas (refugio, social, elevada, nido, espuma: objetos nuevos en el parche, se arman pieza a pieza) y el perro hace lo que dice cada frase; voz ai33 (57,7 s); color más vivo en el paso final (`eq=saturation=1.8:contrast=1.06,colortemperature=temperature=5200:mix=0.6`, junto con la marca de agua).
  - *Para el siguiente (revisión del video terminado + vídeo de referencia del hámster que pasó el usuario):* 1) más vida en el estilo: el hámster tiene sombras oscuras de contacto bajo el animal, suelos con textura (madera, viruta) y colores cálidos y fuertes; llevarlo a la plantilla (sombra bajo el animal, textura de suelo, paleta menos pastel) en vez de solo el filtro de color final. 2) cámaras mucho más cerca del animal (en el hámster ocupa media pantalla; aquí el perro se ve pequeño en los planos generales): más `camara: "detalle"` y menos «general». 3) en el gancho las camas se arman antes de que el perro llegue a su sitio: colocarlo desde el fotograma 0 lejos de lo que se arma; y el calendario de la pared se cruza con los subtítulos: quitar o bajar ese cuadro.
  - *Aplicado en la v2 (pedido del usuario: «el de muestra está mejor hecho»):* en la plantilla (parche) suelo de tablas de madera, paredes cálidas, sin calendario, sombras toon más marcadas, luz cálida, sombra suave de contacto bajo el animal y bajo cada objeto, cámaras más cerca (cerca 6,2 · medio 8,8 · detalle 3,6); en la idea, camas del gancho en los rincones del fondo y planos «medio» en vez de «general». Filtro final más suave (`eq=saturation=1.3:contrast=1.04`).
  - **Importante:** el paso final de ffmpeg tiene que acabar en `format=yuv420p` (y `-movflags +faststart`): con el filtro de color salió en yuv444p y el móvil del usuario no lo podía reproducir.

- **gallinas-protegidas:** primer vídeo con depredadores (diseño propio en `src/motor/gallinas.ts` del parche: zorro que
  escarba y lanza tierra, halcón que vuela en círculos con su sombra, mapache con antifaz que mete la mano), corral con
  valla al fondo y a los lados (tela de gallinero → malla de acero, con puerta y pestillo), malla enterrada, techo de
  malla que baja del cielo, mosquetón y puerta automática de la caseta que se cierra sola. Motor: `animar(t, dt)` (dt =
  segundos desde que apareció el objeto) y `fijo: true` (el objeto aparece y se va de golpe: sin eso, las piezas
  descentradas, como un animal por fuera de la valla, «encogían» hacia dentro del corral). Las gallinas «entran» en la
  caseta con `animales: "monton"` en un punto dentro de ella (las paredes las tapan).
  - *Para el siguiente (revisión del video terminado):* 1) la cámara automática quita un plano si llega otro antes de
    1,2 s: juntar en el mismo momento lo que tenga que verse en un plano (`pon` + `problema` + `camara`), o el plano se
    pierde. 2) en los planos de detalle, apartar antes a los animales de la línea entre la cámara (delante a la derecha)
    y lo que se enseña, o una gallina gigante tapa media pantalla. 3) el jardín sigue siendo pobre (valla, dos árboles,
    cielo liso): probar un fondo pintado de granja como en gato-agua, ahora con el recinto gallinero.

- **baches:** estilo maqueta 3D con la calle cortada justo por el bache (asfalto, base de piedras, suelo), obrero `Toon`,
  lluvia, filtración por las grietas, rejilla atascada con charco, base mojada → barro, camión propio (cabina naranja),
  chorros de barro al pisar (bombeo), hueco negro bajo el parche que crece hasta romperlo; render 17 min (software).
  - *Para el siguiente (revisión del video terminado):* 1) el camión pasa justo encima de la cámara baja y su caja tapa
    medio cuadro un segundo: en planos de corte, los vehículos por el carril de atrás o la cámara más alta. 2) un personaje
    de pie con la cámara baja mete la cabeza en el título: en planos bajos, sin personajes altos cerca. 3) la mitad de
    abajo es tierra lisa: poner algo en el suelo profundo (una tubería, raíces, piedras grandes) para que también tenga vida.
    4) etiquetas a menos de 1 m del centro del plano de corte: más lejos se salen por los lados.

- **filtro-pecera:** plantilla de animales con objetos FUERA del recinto: `donde` admite hasta ±2,5 (una encimera con
  fregadero y grifo a la derecha del acuario) y `alto` sin `animales` fija a qué altura mira la cámara. Bacterias buenas
  como puntos verdes que laten (se van por el desagüe bajo el grifo; se quedan en el cubo). Filtro en 4 estados (sucio,
  con bacterias, nuevo, por partes) y agua turbia para el veneno.
  - *Para el siguiente:* 1) cada vez que se pone un objeto, la cámara hace su propio plano: si hay varios seguidos,
    repetir en cada uno la misma `camara` (o poner un momento solo de cámara después) para no perder el plano.
    2) los objetos de fuera se ven solo en primeros planos: en los planos generales la encimera queda cortada al borde.
    3) el pez casi no actúa (solo sube o baja): probar `uno` con `donde` para que se acerque al filtro o huya.

- **estanque-carpas:** recinto nuevo «estanque» (bloque de tierra en el jardín, cortado por delante, paredes de dentro
  pintadas en degradado azul y rayos de luz: el agua se ve viva), animal nuevo «carpa» (casi de perfil), las otras carpas
  como bancos que nadan cada uno en su piso. Color final: `eq=saturation=1.45:contrast=1.08,vibrance=0.2,unsharp`.
  - **Pedido del usuario (11-dic):** el de la pecera se veía pálido (interior beige, agua celeste). Lo que se ve bien
    es lo del jardín con colores fuertes: preferir escenas al aire libre y colores saturados; la pecera se repasó con
    `eq=saturation=2.0:contrast=1.18:brightness=-0.04:gamma=0.92,vibrance=0.35,colorbalance,unsharp`.
  - *Para el siguiente:* 1) los primeros planos de un objeto no deben tener al animal delante: apartarlo antes
    (`animales: "rincon"`). 2) la parte de abajo (corte de tierra con piedras y raíces) ya tiene vida; el césped del
    jardín de la plantilla es pálido: en un próximo vídeo, probar un verde más fuerte. 3) los patos blancos se pierden
    contra el cielo claro: darles contorno o un fondo con más color.

### Candidatos (búsqueda del 6-dic-2026, NexLev: Shorts en inglés de >1 M en los últimos 30 días)
- **Gallinas protegidas** — PETOPIA 3D «NEVER leave your hens unprotected» 1 M (26-nov, su 3.º éxito tras la caseta 20 M y las camas 3,8 M). En español: no hay versión; lo más cercano «Tu gallina NO puede vivir en un corral de malla» 56 mil. Plantilla: gallinero + jardín ya existen; faltan los depredadores (usar iconos/`recuerdo`) y objetos (malla enterrada, techo de malla, cerrojo, puerta automática). **Recomendado.**
- **Filtro de la pecera** — Lazy Motion «NEVER wash your fish filter under the tap» 1,4 M. En español: lo mejor 22 mil (+ resubida en inglés 38 mil). Plantilla: acuario, filtro y pez ya existen (lo más fácil); faltan grifo y cubo.
- **Gato hidratado** — Dreaster «This Is How You Keep Your Cat HYDRATED» 7,7 M (otro formato, 25 s). En español: ~20 mil. La plantilla no tiene gato: habría que diseñar uno (más trabajo).
- **gato-agua:** primer gato (diseño propio en el parche: atigrado con pecho y patitas blancas, orejas de punta, bigotes, cola que se levanta contento); objetos nuevos cuenco-hondo, cuenco-ancho, fuente-gato (agua animada) y comida-humeda; gancho reforzado «Tu gato vive con sed… y no lo sabes»; el motor ahora empieza el vídeo ya en el plano del primer momento si cae en el primer medio segundo (antes el gancho salía con el animal diminuto).
  - *Para el siguiente:* 1) poner siempre un momento en la primera palabra con `camara: "detalle"` (y el icono en ese mismo momento) para que el gancho salga cerca. 2) la parte de abajo del encuadre sigue quedando vacía (alfombra lisa): meter objetos delante. 3) probar el gato en más temas (arenero, rascador, ventana): gatos y perros son lo que más pesa.
  - *v2 — fondos pintados (como el short del dron que pasó el usuario):* `fondo: "x.jpg"` en la idea (imagen en `public/fondos/` de la plantilla) sustituye la habitación 3D por un dibujo; con `recinto: "ninguno"` también se quita la alfombra y quedan el animal, los objetos y sus sombras sobre el suelo pintado. El fondo se acerca y se desliza con la cámara (parallax). Imagen con ai33 Imagen 3: `POST https://api.ai33.pro/v3/image` JSON `{model_id:"image-v3", prompt, aspect_ratio:"9:16", resolution:"2K"}` (1.200 créditos) → `GET /v3/task/<id>` → `metadata.image_urls[0]` (webp; pasarlo a jpg). **Receta del prompt:** «Hand-painted cartoon illustration… seen from above at a 25-degree downward angle… the floor fills the lower 65 percent as a large open, empty floor area… only the top 35 percent shows the back wall… no people, no animals, no text». Visto desde abajo NO sirve: el suelo no coincide con el 3D y los objetos flotan. Copia del fondo en `videos/<tema>/fondo-*.jpg`.

### Candidatos (búsqueda del 10-dic-2026)
NexLev se quedó sin consultas (plan gratis, 50 por semana; vuelve el 10-dic a las 16:43 UTC), así que no hubo búsqueda de
«outliers». Se miraron a mano en la web de YouTube los canales de PETOPIA 3D y Lazy Motion y búsquedas de Shorts en
inglés del último mes; el hueco en español se comprobó con búsquedas de Shorts en español.
- **Gato que se escapa** — «Your Cat Might Run Away Because of THIS! 😨🐈» 3,8 M (hace ~4 semanas, canal sin comprobar).
  En español: lo mejor «¿Por qué tu gato quiere escaparse?» 28 mil. Plantilla: el gato ya existe. Falta: ver qué dice el
  original (YouTube bloqueó la página del vídeo) y seguramente un fondo pintado (ventana, puerta, jardín). **Recomendado**
  si el error que cuenta se puede enseñar (problema → arreglo).
- **Gallinas protegidas** — PETOPIA 3D «NEVER leave your hens unprotected» ya 1,3 M (era 1 M el 6-dic: sigue creciendo).
  En español sigue libre: lo más cercano reciente «Cómo hacer un gallinero: de caja a fortaleza contra el zorro» 3 mil.
  Plantilla: gallinero y jardín existen; faltan depredadores y objetos (malla enterrada, techo de malla, cerrojo,
  puerta automática). **Plan B seguro.**
- **Filtro de la pecera** — Lazy Motion «NEVER wash your fish filter under the tap» 1,5 M. En español sigue libre:
  «¡Nunca laves el filtro con agua del grifo!» 500 vistas (hace 1 año). Plantilla: lo más fácil (faltan grifo y cubo),
  pero pez y no perro/gato.
- **Terrazas de arroz** — Lazy Motion «Why these 1,300 year old rice terraces never run dry» 4,9 M (hace ~10 días).
  En español no hay versión (solo sale el mismo vídeo con el título traducido automáticamente). Encaja con «nada está
  puesto porque sí» (ingeniería), pero no es mascota y hay que construir el mundo entero (terrazas, canales, bosque).
- **Descartados (quemados en español):** agua del gato junto a la comida (inglés 10 M, español ya 4,5 M); acariciar al
  gato según sus ojos (español 2,8 M y 10 M); error del primer día con el cachorro (inglés 4,4 M, tema de cachorro ya
  quemado). PETOPIA 3D ha pasado a mascotas de fantasía (Godzilla 835 mil): no es nuestro tema.

### Candidatos (búsqueda del 10-dic-2026, tarde, con NexLev)
- **Baches que siempre vuelven** — Things Explained «Why Pothole Always Coming Back» 2,7 M (22-nov). Causa real: el agua
  se queda bajo el asfalto (desagüe atascado), la base de piedra se vuelve barro, cada rueda dobla el firme y escupe agua
  y tierra por las grietas («bombeo»); el parche es una tabla perfecta sobre una esponja mojada. Arreglo: sacar el barro
  hasta el suelo firme y desatascar el desagüe. En español: 5 copias de los últimos 12 días, todas de 1–2 mil (hay
  carrera: velocidad). Estilo 3D maqueta (corte de la calle por capas, como los vídeos del hoyo). **Recomendado.**
- **Filtro de la pecera** — sigue igual (1,5 M en inglés, nada en español). Plantilla de animales: lo más rápido.
- **Defecto de las casas impresas en 3D** — 11,9 M (ABW): las grietas entre capas no son lo peor; para reimprimir una
  pared la máquina necesita entrar por arriba, y con el tejado puesto habría que abrirlo. En español: 1,2 mil. Ojo: es
  una idea sencilla y en parte opinable (37 s); comprobar fuentes antes.
- **Puente sin un solo clavo** — 3,9 M; en español 70–75 mil (Da Vinci): ya algo hecho.
- **Descartados:** gato que se escapa (el original es un sketch de humor en hindi, no un consejo); sofá escondite
  (español 2,2 M); nevera puerta secreta (español 263 mil).

### Candidatos (búsqueda del 11-dic-2026, NexLev; solo temas que caben en la plantilla de animales)
- **El estanque que se alimenta solo** — Lazy Motion «Infinite Food Source» 13,6 M (25-nov). Fórmula idéntica a la
  plantilla: «Si cavas un estanque y lo llenas de carpas, ya tienes una granja. Pero… Así que… Eso es…»: carpa herbívora
  (come la hierba de la orilla) → plateada (filtra las algas) → cabezona (come las pulgas de agua) → común (remueve el
  fondo) → caseta de patos encima (abonan; peces de 10 cm o más) → rueda que airea de noche (amanece sin oxígeno) → disco
  blanco para medir lo verde → se vacía y el lodo abona moreras para gusanos de seda (China, más de 2.500 años).
  En español: lo más cercano «ecosistema de comida infinita» 1,8 mil; temas vecinos (cerdos sobre el estanque 25 mil,
  arroz y peces 48 mil). Plantilla: hace falta un estanque en el jardín y cuatro carpas (colores/tamaños del pez),
  patos y su caseta, la rueda, el disco y las moreras. **Recomendado.**
- **Terrazas de arroz que nunca se secan** — sigue libre (4,9 M en inglés). Más terreno que animales.
- **Descartado:** «If your fish ever follows your finger… don't tap the glass» 1,4 M: es un cuento de miedo, no un consejo.
  La serpiente y su escondite (Rygy 725 mil) ya está hecha en español (1,8 M).

### Preferencias del usuario al entregar
- Estilo: SIEMPRE la plantilla de animales (el de «Nunca dejes a tus gallinas sin protección»). Ver «Imagen».
- (11-dic) Mirado el estilo del short del dron de @nuncacuestionaste (3D con tinta + fondo pintado, la familia de
  mromidev/claude-animated-shorts y del «2.5d_cartoon» del repo original): el usuario prefiere seguir con el de las gallinas.
- Hashtags SIEMPRE separados por comas: `#gatos, #gato, #mascotas, #cuidadoanimal, #shorts`.

## Fórmula de retención (MrBeast, del vídeo «How MrBeast Solved YouTube» de Aprilynne Alter) aplicada a nuestros Shorts
MrBeast apunta a un 70 % de retención. En un vídeo largo sus tiempos son 5 s / 20 s / ciclos de 2-4 min; en un Short de 20-60 s
los dividimos por ~4. Comprobar cada punto en el storyboard antes de montar:
1. **Primer segundo = título + miniatura.** La primera frase dice el título casi palabra por palabra y el primer fotograma
   enseña lo mismo que la miniatura (el animal grande + el objeto del problema). Así quien hizo clic sabe que está en el sitio.
2. **Gancho completo en ≤ 5 s:** contexto (qué pasa), lo que está en juego (por qué importa: salud, dinero, peligro) y una
   pregunta abierta («y al final te digo…»). En el segundo 5 ya empieza el primer problema.
3. **Superar lo esperado / que se note el esfuerzo:** algo que diga «aquí hay trabajo»: escenario rico (fondo pintado),
   objetos que se arman, un dato con fuente («según veterinarios…»).
4. **Variedad visual:** MrBeast corta cada 3-5 s en vídeos largos; en un Short, algo cambia cada 1-2 s (plano, objeto,
   icono, rótulo). Ningún tramo de más de 2 s sin novedad.
5. **Contraste:** alternar el problema (frío, oscuro, el animal tiembla, rojo) con el arreglo (cálido, contento, verde).
6. **Ciclos de energía que crecen:** cada «Pero → Así que → Eso es» es un ciclo; los primeros, cortos y ligeros; el último,
   el más fuerte. Ordenar los 4 problemas de menos a más grave.
7. **Final en alto:** el premio grande al final y la última imagen divertida o tierna (el animal contento), y el «Y recuerda…»
   que enlaza con el principio.
8. **Cortar lo aburrido después de montar:** ver el vídeo como un espectador y quitar cada segundo sin novedad (paseos del
   animal hasta su sitio, pausas). Tras publicar, mirar la curva de retención en YouTube Studio: el segundo donde cae es
   lo que hay que arreglar en el siguiente.

### Resultados 22-dic y lección: el problema está en el primer segundo
- Reto del círculo: 1.2K vistas en 18 h 48 min, 128.7 % de reproducción media (retención excelente), pero pocas vistas.
- Hamburguesa: 9.4K en 6 días, 104.5 %. La más fuerte (abuela): 16.0K en 28 días.
- Canal, últimos 28 días: 61.5K vistas; **68.3 % se quedaron a mirar / 31.7 % lo descartaron** (objetivo: 70 %+).
- Lectura: quien se queda ve el vídeo entero y repite (>100 %). Lo que falla es el deslizamiento del primer segundo.
  El círculo abría con un plano general y personajes pequeños: no se entiende nada en 1 s, y por eso tuvo pocas vistas.
- Regla nueva para el primer fotograma: un personaje grande y cerca haciendo lo imposible, más un rótulo grande con el
  título (3 a 6 palabras) durante ~1.5 s, y la voz desde el fotograma 0. Nada de planos generales al abrir.

### Investigación 30-dic: de qué van las historias estilo bloques con millones de vistas
Búsqueda directa en YouTube (unos 650 vídeos) y transcripción de 7 de los más vistos.
- **Historias con regla rara:** ver tu suerte (8.6M), gritar «ayuda» trae un héroe una sola vez (7.8M), todos salen de fiesta menos yo (7.6M),
  prohibido hablar (7.3M), superpoder de un solo uso (5.4M), pausar personas (3.9M), a los 12 lo olvidas todo (3.5M), si chocas te casas (3.2M).
- **Familia y emoción:** la niña adoptada por el policía (13M en 2 semanas), infancia difícil (37M), papá salva a su hijo (1.2M en 3 días).
- **Memes y juegos concretos** (99 Nights, Dead Rails): 60-135M, pero dependen de personajes y juegos ajenos. No los hacemos.
- **Esqueleto común:** regla en la 1.ª frase → el límite («solo una vez», «a los 12») → 2 o 3 ejemplos rápidos y graciosos →
  el protagonista es la excepción → un peligro real → giro que explica POR QUÉ existe la regla. Duran 43-50 s (los simples) o 2-2,5 min.
- **Copiar el título no funciona:** las copias de «ver tu suerte», «a los 12 olvidas todo» o «pausar» tienen entre 60 y 33 mil vistas.
- **Ideas quemadas (no usar):** abrazos contados, tu sombra, mascotas que hablan un minuto, las cosas perdidas vuelven. Cada una tiene más de
  15 versiones y casi todas se quedan en 1-30 mil vistas. En cada tema solo gana una o dos (la sombra «de grande»: 8.8M en 1 día).
  Antes de escribir un guion, buscar la idea en YouTube en español e inglés.
- **Conclusión:** la idea sola no gana, gana la mejor versión. Nuestra ventaja: personajes que se repiten (abuela, Tito, la nube) y acabado.

### Fórmula de las historias largas «¿Y si tú…?» (del vídeo de TOI de la abuela, 42M, 20 min, leído entero)
1. La pregunta en la 1.ª frase y la historia ya en marcha en el segundo 5 (el bebé recién nacido).
2. Avanza por edades o días («a los 5», «a los 7»): cada tramo es una escena corta con su chiste; más o menos un remate cada 8-10 s.
3. El protagonista no sabe que es especial: la gracia está en la reacción de los demás.
4. Todo lo del principio vuelve al final (sopa, huevos, cuerda): cada chiste es una pieza de la gran escena.
5. A mitad se descubre el secreto; luego pruebas cada vez más grandes; al 80 % un peligro real que obliga a renunciar a ganar.
6. Giro doble: la abuela era el «pez», y se explica por qué lo hizo. Imagen final igual a la primera, y un último chiste.
- Omnify no tiene API y prohíbe el uso automático: el usuario pega la idea a mano. Ideas en `videos/omnify-*/idea.txt`.
