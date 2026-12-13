# Stopwatch City

A 20-second, 9:16 looping 3D edit: a pocket watch stops time in a rainy city. Built on the Astra Edits kit by Mau Baron (renderer, lens and post-processing in `src/core.js` and `src/motion.js`); the scenes, camera, timing and sound are new. See `SHOTMAP.md` for the cut list.

## Run it

Node 20+, Chrome or Chromium with WebGL 2, and FFmpeg with ffprobe. Run `npm ci` once. If Chrome isn't installed as `chrome`, point `CHROME_PATH` at a Chromium binary.

| Goal | Command | File under output |
| --- | --- | --- |
| Phone-size preview | `node render.mjs --preview` | preview.mp4 |
| Full 1080 × 1920 export | `node render.mjs` | stopwatch-city.mp4 |
| Check a transition | `node render.mjs --preview --range 290-310` | preview-290-310.mp4 |
| Stills | `node render.mjs --preview --still 299,300` | frame-299-small.png … |
| Add your music | `node render.mjs --music ./track.mp3` | stopwatch-city.mp4 |
| Rebuild the sound effects | `node sfx.mjs` | assets/sfx.wav |

A new export never overwrites the previous one: the old file is renamed to `…-previous.mp4`.

## Timing for music

The cut sits on a 120 BPM grid (one beat = 30 frames at 60 fps). Big moments land on bar downbeats: the match cut to the moon at 0:05.000, the freeze at 0:08.000, the cut to the water at 0:11.000, the drop hitting at 0:12.000 and the cut back to the watch at 0:18.000. A 120 BPM (or 60/240) track whose first downbeat is at 0:00 lines up. The effects track peaks at −3 dBFS and sits around −24 LUFS, leaving room for music.

## Where things live

- `src/timeline.js`: every cue, the watch reading and the rain clocks. Picture and sound both read it.
- `src/watch.js`: the pocket watch, its backdrop and its two camera moves.
- `src/street.js`: the street, puddle mirror, moon, rain, the drop, splash and ripple, and the street camera.
- `src/motion.js`: 2D lens keys and the impact shakes.
- `sfx.mjs`: synthesised sound effects (ticks, rain, freeze, drop, rewind). No samples.
