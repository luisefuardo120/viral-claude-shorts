// One clock for picture and sound. Pure JS, no three.js, so sfx.mjs can import it too.
// 60 fps, 1200 frames, 120 BPM grid: one beat = 30 frames, one bar = 120 frames.
export const FPS = 60, N = 1200, BEAT = 30
export const CUT_MOON = 300, FREEZE = 480, CUT_DROP = 660, RELEASE = 705, HIT = 720, CUT_WATCH = 1080
export const REWIND_A = 1098, REWIND_B = 1162
// Second-hand ticks, one per second, until the watch reaches 12:00:00 at the freeze.
export const TICKS = [0, 60, 120, 180, 240, 300, 360, 420, 480]

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))
export const sm = (a, b, x) => { const v = clamp((x - a) / (b - a)); return v * v * (3 - 2 * v) }

// A mechanical tick: fast step, small overshoot, settle. u is frames since the tick.
const SNAP = [[0, 0], [1, .42], [2, 1.09], [3, .965], [4, 1.018], [6, .997], [8, 1]]
export function snap(u) {
  if (u <= 0) return 0
  if (u >= 8) return 1
  for (let i = 1; i < SNAP.length; i++) {
    const [b, y] = SNAP[i]
    if (u <= b) { const [a, x] = SNAP[i - 1]; return x + (y - x) * (u - a) / (b - a) }
  }
  return 1
}

// Watch reading in seconds past 11:59. 51 s at the start, 60 s (midnight) at the freeze,
// rewound to 51 s before the loop seam so frame 1199 flows into frame 0.
export function seconds(f) {
  if (f < FREEZE + 8) { const k = Math.floor(f / 60); return 51 + k + snap(f - 60 * k) }
  if (f < REWIND_A) return 60
  if (f < REWIND_B + 10) {
    const u = clamp((f - REWIND_A) / (REWIND_B - REWIND_A))
    const e = u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2
    const settle = f > REWIND_B ? -.35 * Math.sin((f - REWIND_B) / 10 * Math.PI) * Math.exp(-(f - REWIND_B) / 6) : 0
    return 60 - 9 * e + settle
  }
  return 51
}

// Integrated clocks, sampled per frame (fractional frames interpolate).
function integrate(speed, anchorEnd) {
  const out = new Float64Array(N + 1)
  if (anchorEnd) { for (let f = N - 1; f >= 0; f--) out[f] = out[f + 1] - speed(f) / FPS }
  else { for (let f = 1; f <= N; f++) out[f] = out[f - 1] + speed(f - 1) / FPS }
  return out
}
const lerpArr = (arr, f) => { f = clamp(f, 0, N); const i = Math.min(N - 1, Math.floor(f)); return arr[i] + (arr[i + 1] - arr[i]) * (f - i) }

// Street rain: falls until the freeze, stops over 6 frames, then stays still.
const rainSpeed = f => 1 - sm(FREEZE, FREEZE + 6, f)
const RAIN = integrate(rainSpeed, false)
export const rainTime = f => lerpArr(RAIN, f)
export const rainRate = f => rainSpeed(f)

// Rain behind the watch. Shot 1 falls normally from frame 0. In the last shot it hangs,
// runs backwards during the rewind, then accelerates so frame 1199 matches frame 0.
const bgSpeed = f => f < CUT_WATCH ? 1 : -2.4 * sm(REWIND_A, REWIND_A + 14, f) * (1 - sm(REWIND_B - 14, REWIND_B, f)) + sm(1168, 1196, f)
const BG = integrate(bgSpeed, true)
export const bgRainTime = f => f < CUT_WATCH ? f / FPS : lerpArr(BG, f) - BG[N]
export const bgRainRate = f => bgSpeed(f)

// Ripple ring radius in metres, t seconds after the hit. It slows as it spreads.
export const ring = t => t <= 0 ? 0 : .4 * (1 - Math.exp(-t / 1.5))

// Sound cues in frames, shared with sfx.mjs.
export const SOUND = {
  ticks: [0, 60, 120, 180, 240, 300, 360, 420],
  lastTick: 480, whooshMoon: CUT_MOON, freeze: FREEZE, cutDrop: CUT_DROP,
  release: RELEASE, hit: HIT, cutWatch: CUT_WATCH, rewind: [REWIND_A, REWIND_B]
}
