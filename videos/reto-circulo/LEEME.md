# Reto: el último en quedarse en el círculo gana

Primer video del formato de retos con el mundo de bloques propio (23 s, bucle).

- `guion.txt`, `audio.mp3`, `words.json`: voz ai33 (21.8 s).
- `reto-circulo.json`: plan con la escena `arena`. En `arena`: jugadores (`k`: animal o `p5` para persona), momento en que caen (`out`), modo `slide`, `roar`, ganador y tiempo de victoria. Cámaras: `wide`, `close` (focus, side, dist, follow), `duo` (pair).
- `escena-arena.patch`: añade la escena `arena` a `motor-es/scripts/town.js` (después de `escena-lluvia.patch`).
