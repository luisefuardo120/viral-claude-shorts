# En este pueblo, a un niño le llueven monedas del cielo

Episodio 5 del formato "En este pueblo…" (Curiosfera, @curiosferagfx).
Receta completa en `videos/pueblo-abuela/LEEME.md`.

- `guion.txt`, `audio.mp3` (19.9 s), `words.json`.
- `pueblo-monedas.json`: plan de 21 s. Abre y cierra con la lluvia de monedas (bucle).
- `escena-lluvia.patch`: añade al motor en español (`motor-es/scripts/town.js`, ya con `town-es.patch`)
  la escena `rain` (monedas cayendo sobre Leo) y la opción `"coins": true` en `garage` (montaña de monedas en vez del gorila).
