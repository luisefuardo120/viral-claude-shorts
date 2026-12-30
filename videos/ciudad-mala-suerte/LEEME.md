# En esta ciudad, la mala suerte se contagia

Primer Short hecho con la herramienta `Clara-Vale-Studio/roblox-animation` (Apache 2.0, Three.js + Remotion),
con personajes, tiendas, nube, sonidos y música propios. 1080x1920, 30 fps, 20,6 s, 19 planos.

Rehacerlo:
1. Instalar la herramienta (`bash install.sh claude`) y, en `~/roblox-animation-studio`, aplicar `motor/cambios.patch`
   (`patch -p1`) y copiar `motor/ours.ts` a `src/engine/vfx/`.
2. Copiar esta carpeta a `projects/mala-suerte` y convertir `audio.mp3` en `audio/voice.wav` (48 kHz mono).
3. `python sonidos.py` y `python musica.py`; `bash tablero.sh` saca una foto por plano.
4. Render: `npx remotion render src/index.ts Final out/x.mp4 --props=projects/mala-suerte/final.json --muted --gl=angle`
   con `--browser-executable` apuntando a **chrome-headless-shell** (con el Chrome completo salen imágenes desplazadas).
5. `bash mezcla.sh` y unir `audio/final.wav` con el vídeo.

Efectos propios (`motor/ours.ts`): `nube` (cara triste/feliz, salto `hop`, lluvia), `charco`, `rayo`, `toque`, `flor`, `fachada`.
No usar "Roblox" en títulos ni hashtags.
