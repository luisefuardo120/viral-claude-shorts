# Encargo para una sesión nueva: buscar los próximos temas virales

Canal: Curiosfera (@curiosferagfx), Shorts animados en español. El usuario es principiante: háblale en español sencillo,
frases cortas, sin tecnicismos. Rama de trabajo: `claude/gta6-animated-shorts-channel-qjmzrs` (commit y push ahí).
Lee primero `prompts/canal.md` (estrategia, registro de mejoras, candidatos y preferencias del usuario).

## Qué hay que hacer
Encontrar **temas que ya han funcionado en inglés (más de 1 millón de vistas, recientes) y que en español no estén hechos,
o estén hechos flojo** (menos de ~50 mil vistas). Entregar una lista corta y recomendar uno. **No hacer el vídeo**:
solo el análisis; el usuario elige.

## Cómo (el plan que ya teníamos)
1. **NexLev** (herramientas `mcp__NexLev__*`, cárgalas con ToolSearch):
   - `faceless_outliers_videos` con `videoType: "shorts"`, `languages: ["english"]`, `minViews: 1000000`, fecha de subida de
     los últimos 30-45 días y una `query` en lenguaje natural del tema (cuidado de mascotas en 3D «NEVER do X to your…»,
     ingeniería cotidiana «why is X shaped like…», construcción).
   - `youtube_channel_shorts` con `sort_by: "popular"` de los canales que salgan bien (por ejemplo PETOPIA 3D
     `UCdKpB5BdYwmrvs9QP7HCL6w`, Lazy Motion `UCGd4sKWTABoivrlFwlnXCXQ`).
2. **Comprobar el hueco en español:** `youtube_search` con `type: "shorts"`, `lang: "es"` y el tema dicho de 2-3 formas.
   Anotar la mejor versión en español y sus vistas.
3. **Filtrar** con lo que aprendimos (ver «Por qué unos llegan a millones» abajo).
4. **Entregar** una tabla: tema · vistas en inglés (y canal) · mejor versión en español · si la plantilla lo puede hacer ya
   o qué faltaría · recomendación. Apuntar la lista en `prompts/canal.md` (sección «Candidatos») y hacer commit y push.

## Por qué unos llegan a millones (lo aprendido, úsalo para filtrar)
- **El tema pesa más que el estilo:** el mismo canal (PETOPIA 3D), con el mismo estilo, tiene 20 M (perro), 3,8 M (perro)
  y 30 mil (gato en el suelo, conejo, pollitos). **Prioridad: perros y gatos**, con un error que comete casi todo el mundo.
- **Gancho de 2 segundos:** frase que suene a «lo estás haciendo mal» + promesa para el final.
- **Estructura:** problema que se ve → arreglo → nombre, 4 veces; cierre en bucle («Y recuerda…»).
- El estilo tiene que estar bien hecho, pero no es lo que hace el millón. Constancia: 3-4 vídeos por semana.

## Ya hecho o descartado (no repetir)
- Hechos: puerta de la caseta del perro, camas del perro, gato que bebe poca agua, gallinas protegidas (10-dic), baches que siempre vuelven (10-dic), filtro de la pecera (11-dic), estanque de carpas (11-dic).
- Quemados en español: las 5 ideas de la plantilla de animales (pollitos, conejo y rejilla, betta, gallinas en el suelo,
  cachorro primera noche).
- Candidatos ya encontrados (6-dic-2026), siguen libres: gallinas sin protección (1 M) y filtro de la pecera lavado con
  agua del grifo (1,4 M). Mira si siguen teniendo hueco y súmalos a la lista si es así.

## Lo que la plantilla ya sabe hacer (para valorar el esfuerzo)
- Animales: perro, **gato** (nuevo), gallina, pollito, conejo, pez.
- Objetos: más de 50 (camas de perro, cuencos, fuente, comida húmeda, arenero, caseta, mantas, parque…).
- **Fondos pintados con IA** (ai33 Imagen 3, 1.200 créditos cada uno): cualquier entorno (cocina, jardín, granja,
  parque). Receta en `prompts/canal.md`. Esto abre temas que antes no se podían hacer.

## Preferencias del usuario
- **Estilo fijo: la plantilla de animales** (como `videos/gallinas-protegidas/`). Al filtrar, prioriza temas que se cuenten
  con animales y su casa/recinto (perros, gatos, gallinas, conejos, peces…): un tema de calles o máquinas no encaja.
- Hashtags siempre separados por comas.
- Vídeos finales con `format=yuv420p` (si no, el móvil no los reproduce).
