# En este pueblo, cada vez que gritas, tu mascota crece

Primer vídeo con la fórmula de retención (prompts/canal.md) y el primer segundo nuevo:
personaje grande y cerca, rótulo con el título (`title` en el plan) y la voz desde el fotograma 0.

- `guion.txt`, `audio.mp3` (24.8 s), `words.json`.
- `pueblo-grito.json`: plan de 26 s. Escalada x2 → x5 → x20 → el pingüino tapa el sol.
- `escena-crecer.patch`: añade a `motor-es/scripts/town.js` (después de `escena-pupitre.patch`) la escena `grow`
  (pet, who, from, to, shout, delay, speed, tag, cam hero/wide/calm/tiny, eclipse, sun) y el rótulo `plan.title`.
