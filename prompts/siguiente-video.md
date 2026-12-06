# Encargo para una sesión nueva: Short «Nunca le des a tu perro una sola cama»

Canal: Curiosfera (@curiosferagfx), Shorts 3D en español. Estrategia (prompts/canal.md): replicar en español éxitos en inglés
(este tema hizo 3,5 M en inglés en PETOPIA 3D; la mejor versión en español, 11 mil). El usuario es principiante: háblale en
español sencillo, frases cortas, sin tecnicismos. Rama de trabajo: `claude/gta6-animated-shorts-channel-qjmzrs` (commit y push ahí).

## 1. El guion (YA APROBADO por el usuario: no lo cambies)

> Nunca le des a tu perro una sola cama. Y al final te digo cuál necesita cuando se haga mayor. Si tu perro tiene una cama en un rincón, ya tiene dónde dormir. Pero tú estás en el salón, y él deja su cama para tumbarse en el suelo, a tus pies. No es terco: es un animal de manada y quiere dormir cerca de su familia. Así que le pones una segunda cama donde pasáis más tiempo. Eso es la cama social. Pero cuando hay visitas o ruido, se agobia y no descansa. Así que la primera cama va en un rincón tranquilo, lejos del paso. Eso es su refugio. Pero en verano jadea y se tumba sobre las baldosas frías. Así que le das una cama elevada de tela, que deja pasar el aire por debajo. Eso es la cama de verano. Pero en invierno se hace una bola temblando. Así que le das una con bordes altos, donde se acurruca y guarda su calor. Eso es la cama nido. ¿Y cuando se haga mayor? Una cama de espuma firme y bajita, que alivia sus articulaciones. ¿Cuántas camas tiene tu perro? Cuéntamelo abajo. Y recuerda…

Fuentes (ponlas en `videos/cama-perro/fuentes.md` y en la descripción):
- AKC (catre elevado = fresco; camas con bordes/cerradas = guardan calor, refugio): https://www.akc.org/expert-advice/lifestyle/choosing-right-dog-bed/ y https://www.akc.org/expert-advice/home-living/the-best-dog-beds-for-your-canine-pal/
- Varias camas (una con la familia, otra para estar solo): https://outwardhound.com/furtropolis/pets/how-many-dog-beds-should-a-dog-have ; https://www.diggs.pet/blog/how-many-dog-beds-should-a-dog-have-a-guide
- Espuma para perros mayores: https://rover.com/blog/orthopedic-dog-bed-do-i-need ; https://www.petsmart.com/learning-center/dog-care/does-your-pup-need-an-orthopedic-dog-bed

## 2. Herramienta: plantilla «Shorts 3D de Animales» + nuestras mejoras

1. Instálala (la red ya permite yss.ale-ferr.com): `bash plantillas/shorts-3d-animales/instalar-linux.sh` → queda en `/home/user/shorts-3d-animales`
   con `mejoras.patch` aplicado. Lee su `CLAUDE.md` y `GUIA-IDEAS-PROPIAS.md`. Comandos: `./animales objetos | nueva | voz N | fotos N | montar N | tsc`.
2. Nuestras mejoras (ya en el parche): subtítulos karaoke arriba (`clave` en la idea), insignias ✓/✗ abajo (`insignia`),
   líneas rojas de medida (`medida`), `armar: true` (el objeto se arma pieza a pieza), `camara: "detalle" | "lado"`,
   perro gris azulado con frío (`accion: "temblar"`), azul mojado. Ejemplo completo: `videos/caseta-perro/idea-6.ts`.
3. Crea la idea: `./animales nueva "Nunca le des a tu perro una sola cama"`; pega el guion EXACTO en su archivo de `Guiones/`.
   Lugar `casa` (salón), recinto `ninguno`, animal `perro`, cuantos 1, música `tranquilo` o `curioso`.
4. Objetos nuevos en `src/motor/objetos.ts` (mismo estilo que `camaPerro`/`caseta` del parche; regístralos en CREAR y
   revísalos con el taller, ver la guía): `cama-elevada` (catre: marco con patas y tela tensa), `cama-nido` (bordes altos,
   casi cerrada), `cama-espuma` (colchón bajo y grueso, firme). La `cama-perro` que ya existe sirve de cama básica y social.
5. Momentos (como el short del hámster que analizamos: el animal hace lo que dice la voz en cada frase, cámara variada):
   - gancho: dos camas se arman (`armar`) y el perro mira; insignia «¿cuál de mayor?».
   - «rincón»: cama en el rincón del fondo; el perro duerme. «salón/pies»: se levanta y se tumba en el suelo delante
     (`camara: "detalle"`), insignias ✗ «suelo»/✓ «cerca de ti»; «segunda cama»: otra cama (`armar`) delante; «cama social».
   - «visitas/ruido»: `problema: "ruido"`, `accion: "temblar"`; «rincón tranquilo»: vuelve a la del fondo y duerme; «refugio».
   - «verano/jadea»: `problema: "calor"`, tumbado (no hay baldosas: usa el suelo), insignia ✗ «calor»; «cama elevada»
     (`armar`), sube y duerme; `medida` de la altura; «cama de verano».
   - «invierno/bola»: `noche: true`, `accion: "temblar"` (se pone gris), insignia ✗ «frío»; «bordes altos»: `cama-nido`,
     se mete y duerme; «cama nido»; `noche: false` después.
   - «mayor»: `cama-espuma` (`armar`), insignia ✓ «articulaciones»; «abajo»: contento; «recuerda»: `camara: "general"`.
6. `animales voz N` necesita el audio en «Pon aquí tu voz». Genera la voz con ai33 (la credencial ya está guardada):
   POST https://api.ai33.pro/v3/text-to-speech con cabecera `xi-api-key: proxy-injected`, `--form-string text=<guion>`
   (NUNCA -F text=, se corta en «;»), `voice_id=fishaudio_5e95c590cfcb46ab927a9ec7b35a88c7`, `speed=1`,
   `with_transcript=false`; da `task_id`; consulta `GET https://api.ai33.pro/v3/task/<id>` hasta `status` = done y baja
   `metadata.audio_url`. Coste ~1.100 créditos: hazlo UNA sola vez. Con la voz: `HF_HUB_DISABLE_XET=1 ./animales voz N`.
7. `animales fotos N` → mira `salida/fotos-N.jpg`, arregla encuadres (el perro tiene que verse en cada frase) → `animales montar N`.
8. Marca de agua (sutil, abajo, letra Lemon del repo) sobre el vídeo de «Vídeos listos/»:
   `ffmpeg -i "<vídeo>" -vf "drawtext=text='@curiosferagfx':fontfile=assets/fonts/Lemon-Regular.ttf:fontsize=30:fontcolor=white@0.45:shadowcolor=black@0.3:shadowx=1:shadowy=1:x=(w-text_w)/2:y=1700" -c:a copy -c:v libx264 -crf 18 videos/cama-perro/final.mp4`
9. Guarda en `videos/cama-perro/`: guion.txt, idea-N.ts, fuentes.md (el final.mp4 no va a git). Si cambiaste la plantilla,
   regenera `plantillas/shorts-3d-animales/mejoras.patch` (diff contra una descarga limpia de la plantilla) y comprueba
   que aplica con `patch --dry-run`. Commit y push.
10. Entrega al usuario: el vídeo, título, descripción corta (con las fuentes y el crédito de la música que pone el .txt de
    la plantilla, obligatorio por la licencia CC BY 4.0) y hashtags; y 3 mejoras para el siguiente (apúntalas en prompts/canal.md).
