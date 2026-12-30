# En esta ciudad, las nubes están prohibidas

Segundo Short con la herramienta de bloques (47 s, 40 planos, 1080x1920). Lola, la nube de la abuela, y el alcalde del tupé naranja.
La receta completa está en `videos/ciudad-mala-suerte/LEEME.md`; aquí va la versión más nueva del motor (`motor/`), que la sustituye.

- `audio.mp3`: voz ai33 acelerada un 12 % (46,4 s); `words.json`: tiempos ya ajustados.
- `base.py` + `make_story.py` → `story.json`. `musica.py` necesita también el `musica.py` de mala-suerte (instrumentos).
- `parcial.sh 0,5,12` saca fotos de planos sueltos; `render.sh` renderiza por tramos y se puede relanzar; `mezcla.sh` une voz, efectos y música.
- Efectos nuevos: `cuarto`, `armario`, `jaula`, `rio`, `paraguas`, `cartel`, `fuego`; caras de nube `susto` y `dormida`, lazo (`bow`) y trayectorias (`keys`).
- Pelo nuevo: `tupe`, `tupeNino`, `chef`.
