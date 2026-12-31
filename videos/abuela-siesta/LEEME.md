# Cómo escaparte de la siesta en casa de tu abuela (guion aprobado, escena de prueba)
Estilo nuevo: juguete redondeado con luz real, hecho en Blender Cycles (paquete `bpy` 5.3, Python 3.13, `~/.craftcast/bpyenv`).
La casa se ve cortada por la mitad, con el túnel debajo. Personajes propios. De los videos de referencia solo se toma
la fórmula "si… pero… así que…", no los personajes ni las escenas.

- `lib.py`: formas, materiales y huesos. `gente.py`: Tito en pijama y la abuela. `escena.py`: cuarto, tierra, túnel, luz, cámara y movimiento.
- `python escena.py ANCHO MUESTRAS CUADROS CARPETA` (ej. `720 20 1-132 out/f`). Salta los cuadros ya hechos.
- Unos 35 s por cuadro a 720x1280 en 4 núcleos. `sonido.py` arma voz, efectos y música.
