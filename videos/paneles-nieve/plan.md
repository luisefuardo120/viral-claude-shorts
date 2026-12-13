# Paneles solares y nieve: the world

**Idea:** solar panels are smooth glass, so in winter the snow on them melts underneath and slides off in one block onto
whatever is below (your car). That's why roofs with panels in cold places have snow guards ("frenos de nieve").
Format: a calm narrator, a "what happens if" story, a neighbor who laughs, a real fact and a twist.
Style: matte low-poly 3D, one shared suburban set, plus a dark "lab" set for the cutaway and the analogies.
No existing characters: the two people are original designs.

## Cast
- **Hero house** (simple, the panels are textured): cream walls 8 m wide, 5 m deep, 3 m tall; a red-brown gable roof
  (ridge at 5.1 m, pitch about 35°) whose front slope faces the street (+z). White door, two windows that light up at
  night. Everything on the front slope lives in a roof frame tilted with it (`roof`), so panels, snow and guards slide
  along it.
- **Solar panels** (textured, the hero object): 12 panels (4 across × 3 down), 1.6 × 0.92 m, dark blue glass with a
  thin silver cell grid and a glossy finish. States: `absent` → `drop` (each falls 4 m onto the roof with a bounce,
  0.12 s apart) → `on`; `warm` (an orange glow 0..1 that shows they heat up in the sun).
- **Roof snow slab** (simple): one white block 7.6 × 3.0 m over the panels. States: `none`, `grow` (thickness 0 → 0.5 m),
  `warm` (an orange layer of heat under it), `slide` (moves down the slope, distance s), `fall` (leaves the eave and drops
  with gravity, tumbling a little), `melt` (thickness shrinks while held), then hidden.
- **Snow guards** (simple, metal gray): 14 little brackets and a bar along the eave. States: `absent` → `pop` (each one
  springs in, staggered) → `on`.
- **Hero car** (simple): red compact, 1.9 × 4 m, parked nose to the street right under the eave. States: `clean`,
  `buried` (a white mound springs over it, 3.4 m long, 2 m high).
- **Neighbor house** (simple): the same shape with blue walls and a gray roof, 12 m to the right, with its own blue car
  under its eave. Twist states: `panels` (12 panels drop on its roof) with NO guards; `night snow` on its roof.
- **"Tú" (the hero)**: an original man, 1.85 m, orange jacket, dark blue jeans, brown boots, a short brown beard and a
  gray beanie. Joints: neck, shoulders, elbows, wrists, waist, hips, knees, ankles. States: `idle` (breathing),
  `point` (right arm up at the roof, head up), `cheer` (both arms up in a V, a small bounce), `shock` (hands go up to
  the head, mouth open). Transitions blend over 0.35 s.
- **The neighbor**: an original older man, 1.8 m, green sweater, tan pants, round belly, bald top with white side hair
  and a big white mustache. Same joints. States: `idle`, `laugh` (leans back, one hand on the belly, the other points,
  shaking fast, mouth open), `shock`.
- **Sun** (simple): a glowing yellow ball with a soft halo; rises in the morning shot.
- **Snowfall**: 600 flakes falling in a loop over an area; density 0..1.
- **Dump truck** (analogy, simple): a yellow truck with a gray bed full of snow; the bed tips up and the load slides
  onto a red car (the same design as the hero's), which ends `buried`.
- **Cutaway** (lab set): the roof edge sliced like a cake, seen from the side: brown roof deck, the dark glass of the
  panel with a bright edge, a blue water film that grows between the glass and the snow (`melt`), and the snow block
  that slides down (`slide`), with a yellow arrow along the slope.
- **Ice rink** (lab set, analogy): a pale-blue glossy rink with white boards; a snow block glides across it without
  stopping.

## Sets
- **Street** (one shared set): green lawn that turns white with snow (0..1), sky from blue (day) to pale gray (winter)
  to dark navy (night), the two houses, their driveways and cars, a row of simple trees behind and clouds. Ambient:
  clouds drift, people breathe, snowfall when it snows.
- **Lab**: dark blue-gray backdrop, soft studio light, for the cutaway and the rink.

## Camera shots
- `wide`: front three-quarter of the hero house with the car, from 22 m, slow drift.
- `roof`: closer and higher on the front slope (panels fill the frame).
- `neighbor`: medium shot of the neighbor laughing with the hero house behind him.
- `edge`: low, by the car looking up at the eave (for the fall and the burial).
- `guards`: close-up along the eave and the guard row.
- `night`: wide on the neighbor's house at night with the snow falling.
- `cut`: side view of the cutaway; `rink`: three-quarter on the rink; `truck`: side view of the truck and the car.
All subjects between y 600 and 1500 (titles take the top), inside x 80–1000.

## Visual language
- Yellow arrow = "this moves this way". Orange glow = heat. Blue film = water.
- Things that arrive drop in with a spring bounce; things that fall use real gravity.

## Sound
One tempo, 92 BPM in D. Curve: curious hook → playful install and neighbor → tense winter → wonder at the sun →
curious analogy → tense slide → energetic crash (impact on "Pum") → calm fix → wonder at the fact → playful twist.
SFX: pop for panels and guards, whoosh for the slide, impact for the burial, scratch for the twist. Ambience: wind
in the snow scenes.
