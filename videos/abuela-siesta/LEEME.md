# Cómo escaparte de la siesta en casa de tu abuela (47 s, 18 tomas)
Estilo nuevo: juguete redondeado con luz real, hecho en Blender Cycles (paquete `bpy` 5.3, Python 3.13, `~/.craftcast/bpyenv`).
La casa se ve cortada por la mitad, con el túnel debajo. Personajes propios. De los videos de referencia solo se toma
la fórmula "si… pero… así que…", no los personajes ni las escenas.

- `lib.py`: formas, materiales y huesos. `gente2.py`: Tito, la abuela (con colores cambiables), bocas y casco.
- `bloques.py` y `mundo.py`: casa, jardín, tierra con huecos, mecedora con motor, chorros, cámara y luces.
- `planos.py`: las 18 tomas, con sus tiempos según la voz (`A3`).
- `ver.sh "p1 p2" 0.1,0.5,0.9`: hoja de fotos chicas para revisar. `todo.sh`: todo a 720x1280, retoma donde quedó.
- Unos 30 a 40 s por imagen en 4 núcleos: cerca de 10 horas en total. No correr otra cosa pesada a la vez.
