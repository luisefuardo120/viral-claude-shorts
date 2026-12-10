# Plan: ¿Por qué los baches siempre vuelven?

Idea: el bache vuelve porque el problema está debajo (agua atrapada en la base → barro → el peso de cada rueda la
bombea hacia fuera por las grietas → hueco → el parche se queda en el aire y se rompe). El arreglo va abajo.
Estilo: 3D maqueta del canal (`styles/3d/diorama.ts`), corte del terreno como los vídeos del hoyo, obrero 2D `Toon`.

## Reparto
- **Calle cortada (protagonista, con textura):** bloque de 16 × 9 m; el frente (z = 0) es el corte y pasa justo por el
  bache. Capas en el corte: asfalto (0,3 m, negro con granos), base de piedras apretadas (0,8 m, gris beige, celdas de
  piedra), suelo (marrón). Acera clara al fondo con bordillo y una rejilla de desagüe (x 3,5).
  Estados: `hueco` (sin parche: se ve el fondo de piedras), `parche` (asfalto nuevo, más brillante), `doblado` (baja
  0,1 m bajo la rueda), `grietas` 0..1 (tela de araña), `roto` 0..1 (6 trozos caen al hueco).
- **Base:** `mojada` 0..1 (se oscurece azul), `barro` 0..1 (marrón brillante), `hueco` 0..1 (vacío negro bajo el parche
  que crece), `firme` 0..1 (piedra limpia nueva, más clara, tras el arreglo).
- **Agua:** lluvia (gotas), filtración (gotitas azules que bajan por las grietas en el corte), charco alrededor de la
  rejilla atascada de hojas (crece / se vacía en remolino).
- **Camión:** diseño propio y genérico (cabina naranja, caja blanca, sin marcas), 3 ejes; avanza por x y sus ruedas pasan
  por encima del parche.
- **Chorro:** agua marrón que salta por las grietas al pasar la rueda; partículas de tierra que suben desde la base.
- **Coches:** dos utilitarios sencillos (azul, rojo) para el final.
- **Obrero:** el `Toon` del canal (chaleco naranja, gorra azul), con pala y pisón.

## Cámaras
- `corte`: tres cuartos de frente, elevada, ve el corte y la calle (la de todo el vídeo, con deriva lenta).
- `seccion`: baja, de frente al corte, cerca de la base (para el agua, el barro y el hueco).
- `rejilla`: hacia la rejilla del desagüe.
- `camion`: más abierta, para que el camión entre en cuadro.

## Lenguaje visual
- Etiquetas `dioLabel` con flecha: verde = la pieza buena, rojo = el problema, amarillo = el dato.
- Subtítulos palabra a palabra (`dioCaptions`), título arriba con la palabra clave en lima.

## Sonido
- 108 bpm. Curva: gancho curioso → parche tranquilo → base calma → lluvia tensa → camión enérgico → bombeo tenso →
  se rompe (oscuro) → arreglo triunfal. Efectos: pop en etiquetas, thump del pisón, whoosh del camión, impact al romperse.
