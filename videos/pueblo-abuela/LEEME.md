# «En este pueblo, la más fuerte es la abuela» (skill in-this-town, voz ai33)

- `guion.txt`: el guion; `audio.mp3`: la voz de ai33 (una toma); `words.json`: el segundo de cada palabra (faster-whisper).
- `pueblo-abuela.json`: el episodio editable (escenas, frases y palabras de los subtítulos con sus tiempos).
- `town-es.patch`: los rótulos en español (DÍA, M, AÑOS) sobre una copia de `scripts/town.js` del skill.
- `hacer-musica.mjs`: saca solo la música y los efectos del pueblo, para mezclarlos con la voz.

Para rehacerlo (con el skill instalado en `~/.claude/skills/in-this-town`):
1. Copia del motor en español: copia `scripts/` y `package.json` del skill a una carpeta `motor-es`, enlaza su
   `node_modules` y aplica `town-es.patch` a `motor-es/scripts/town.js`. Copia `hacer-musica.mjs` dentro de `motor-es`.
2. Música: `node motor-es/hacer-musica.mjs pueblo-abuela.json musica.raw` (f32le, 44,1 kHz, mono).
3. Mezcla: voz + música con ffmpeg (`amix`, `loudnorm=I=-14`) → `mezcla.wav`, alargada hasta la duración.
4. Vídeo: `node motor-es/scripts/make.mjs --plan pueblo-abuela.json --audio mezcla.wav --out pueblo-abuela.mp4`.
