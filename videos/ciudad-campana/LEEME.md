# ¿Y si todos olvidaran el día de ayer… menos tú? (guion aprobado)

Cada pieza vuelve: algodón (por qué recuerdas), chiste, helado, avión, bufanda (cuerda y silenciador de la campana).
Regla explicada al final: la campana se puso para olvidar la rotura de la presa.

Qué falló en la versión de Omnify (4 min 57 s, 1054x592): escenas casi negras y vacías; objetos flotando sobre fondo liso
en vez de la acción (bicicleta, helado, bufanda); Leo salió con traje, corbata y sombrero; personajes diminutos o quietos.

## Cómo se hace (78,5 s, 67 planos, 1080x1920)
Receta base: `videos/ciudad-mala-suerte/LEEME.md`. Se copia todo a `projects/campana/` del estudio y `motor/` encima del motor.
1. `sonidos.py` y luego `prep.sh` (arma los planos y la mezcla de voz y efectos).
2. `parcial.sh 3,28 a` da fotos de planos sueltos; `mov.sh 1144-1195 2` da una tira de movimiento.
3. `musica.py` y `mezcla.sh`. La música se corta del todo en "Medianoche. Silencio."; es a propósito.
4. `render.sh`: tramos de 50 imágenes, retoma donde quedó. **Nunca dos renders a la vez**: el navegador pierde la imagen
   y los personajes salen negros. `CanvasHost.tsx` ahora hace fallar el tramo si eso pasa, y se repite solo.
