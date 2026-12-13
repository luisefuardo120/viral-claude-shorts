// Builds assets/sfx.wav: the sound-effects track, synthesised from the same timeline
// as the picture. No music, so there is room for yours. Run: node sfx.mjs
import fs from 'node:fs'
import path from 'node:path'
import {fileURLToPath} from 'node:url'
import {FPS, N, SOUND, seconds, REWIND_A, REWIND_B} from './src/timeline.js'

const SR = 48000, LEN = Math.round(N / FPS * SR)
const L = new Float32Array(LEN), R = new Float32Array(LEN)
const at = f => Math.round(f / FPS * SR)
let seed = 12345
const rnd = () => ((seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296) * 2 - 1
const add = (i, l, r = l) => { if (i >= 0 && i < LEN) { L[i] += l; R[i] += r } }
const smooth = (a, b, x) => { const v = Math.min(1, Math.max(0, (x - a) / (b - a))); return v * v * (3 - 2 * v) }

// Simple filters.
const onePoleLP = (hz) => { const a = Math.exp(-2 * Math.PI * hz / SR); let y = 0; return x => (y = (1 - a) * x + a * y) }
const onePoleHP = (hz) => { const lp = onePoleLP(hz); return x => x - lp(x) }
function bandpass(hz, q) {
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0, w, al, b0, a0, a1, a2
  const set = f => { w = 2 * Math.PI * f / SR; al = Math.sin(w) / (2 * q); b0 = al; a0 = 1 + al; a1 = -2 * Math.cos(w); a2 = 1 - al }
  set(hz)
  const run = x => { const y = (b0 * x - b0 * x2 - a1 * y1 - a2 * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; return y }
  run.set = set; return run
}

// Watch tick: a bright click with a short metallic ring. pan -1..1, reverse plays it backwards.
function tick(f, gain, {pan = 0, muffle = 1, reverse = false, heavy = 0} = {}) {
  const n = Math.round(.09 * SR), buf = new Float32Array(n)
  const hp = onePoleHP(1800), lp = onePoleLP(9000 * muffle)
  for (let i = 0; i < n; i++) {
    const t = i / SR
    let x = hp(rnd()) * Math.exp(-t * 900) * .9
    x += (Math.sin(2 * Math.PI * 4170 * t) * .35 + Math.sin(2 * Math.PI * 6230 * t) * .2) * Math.exp(-t * 160)
    x += heavy * Math.sin(2 * Math.PI * 140 * t) * Math.exp(-t * 35) * 1.4
    x += heavy * Math.sin(2 * Math.PI * 920 * t) * Math.exp(-t * 60) * .3
    buf[i] = lp(x)
  }
  const s = at(f) - (reverse ? n : 0)
  for (let i = 0; i < n; i++) { const v = buf[reverse ? n - 1 - i : i] * gain; add(s + i, v * (1 - pan) * .7, v * (1 + pan) * .7) }
}

// Rain bed: stereo noise, filtered, with tiny drop plinks. level(t) in seconds.
function rain(level, muffle) {
  const lpL = onePoleLP(1), lpR = onePoleLP(1), hpL = onePoleHP(250), hpR = onePoleHP(250)
  let aL = 0, aR = 0
  for (let i = 0; i < LEN; i++) {
    const t = i / SR, g = level(t); if (g <= 0) { aL = aR = 0; continue }
    const m = muffle(t), k = Math.exp(-2 * Math.PI * (900 + 7000 * m) / SR)
    aL = (1 - k) * hpL(rnd()) + k * aL; aR = (1 - k) * hpR(rnd()) + k * aR
    add(i, aL * g * .22, aR * g * .22)
    if ((rnd() * .5 + .5) < 0.0009 * g) plink(i / SR * FPS, .05 * g * (.3 + (rnd() * .5 + .5)), m, (rnd() * .5 + .5) * 2 - 1)
  }
}
function plink(f, gain, bright = 1, pan = 0, base = 1800) {
  const n = Math.round(.06 * SR), s = at(f), fr = base * (.7 + .6 * (rnd() * .5 + .5)) * (.5 + .5 * bright)
  let ph = 0
  for (let i = 0; i < n; i++) { const t = i / SR; ph += 2 * Math.PI * fr * (1 + 1.8 * t / .06) / SR; const v = Math.sin(ph) * Math.exp(-t * 70) * gain; add(s + i, v * (1 - pan * .6), v * (1 + pan * .6)) }
}
// Noise sweep for whooshes. dir 1 rises, -1 falls; reverse swells into the cue frame.
function whoosh(f0, f1, gain, lo, hi) {
  const bp = bandpass(lo, 1.2), s = at(f0), e = at(f1)
  for (let i = s; i < e; i++) {
    const u = (i - s) / (e - s), env = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.15)), 2) * (u > .87 ? 1 - smooth(.87, 1, u) : 1)
    bp.set(lo * Math.pow(hi / lo, u)); const v = bp(rnd()) * env * gain; add(i, v * (1.1 - u * .2), v * (.9 + u * .2))
  }
}
function swell(f0, f1, gain, hz) {
  const bp = bandpass(hz, .9), s = at(f0), e = at(f1)
  for (let i = s; i < e; i++) { const u = (i - s) / (e - s), v = bp(rnd()) * Math.pow(u, 3) * gain; bp.set(hz * (1 + 2.5 * u)); add(i, v, v) }
}
function tone(f0, dur, hz, gain, decay, {attack = .005, trem = 0, pan = 0} = {}) {
  const s = at(f0), n = Math.round(dur * SR)
  for (let i = 0; i < n; i++) { const t = i / SR, env = Math.min(1, t / attack) * Math.exp(-t * decay) * (1 + trem * Math.sin(2 * Math.PI * 3.1 * t)); const v = Math.sin(2 * Math.PI * hz * t) * env * gain; add(s + i, v * (1 - pan), v * (1 + pan)) }
}

const sec = f => f / FPS
const FREEZE = SOUND.freeze, HIT = SOUND.hit, CUT = SOUND.cutWatch
// 1. Rain: muffled behind the watch, open on the street, cut dead at the freeze,
//    back in (muffled) for the last beat so the loop is seamless.
rain(t => {
  const f = t * FPS
  if (f < FREEZE) return 1 - .85 * smooth(FREEZE - 2, FREEZE + 3, f)
  if (f < FREEZE + 4) return .15 * (1 - (f - FREEZE) / 4)
  return smooth(1130, 1199, f)
}, t => { const f = t * FPS; return f < SOUND.whooshMoon - 6 || f >= CUT ? .12 : smooth(SOUND.whooshMoon - 6, SOUND.whooshMoon + 6, f) })
// 2. Ticks: on screen, then on the cut, then off screen and softer, then midnight.
for (const f of SOUND.ticks) {
  const off = f > SOUND.whooshMoon
  tick(f, off ? .32 : f === SOUND.whooshMoon ? .7 : .85, {muffle: off ? .35 : 1, pan: off ? .2 : 0})
}
tick(SOUND.lastTick, 1, {heavy: 1})
// 3. Match cut to the moon.
whoosh(SOUND.whooshMoon - 16, SOUND.whooshMoon + 22, .5, 300, 3200)
// 4. Freeze: reverse swell in, sub boom, a thin high ring that hangs in the silence.
swell(FREEZE - 34, FREEZE, .55, 700)
tone(FREEZE, 2.4, 52, .75, 1.9, {attack: .004})
tone(FREEZE, 2.4, 104, .25, 3)
tone(FREEZE, 5.8, 3150, .035, .55, {attack: .05, trem: .2})
tone(FREEZE, 5.8, 4730, .018, .7, {attack: .08, trem: .3, pan: .3})
// Room tone in the stopped world, very low.
{ const lp = onePoleLP(380); for (let i = at(FREEZE + 4); i < at(CUT); i++) { const u = (i - at(FREEZE)) / (at(CUT) - at(FREEZE)); const v = lp(rnd()) * .05 * Math.min(1, u * 8); add(i, v, v) } }
// 5. Cut low over the water, the drop lets go, the drop hits.
whoosh(SOUND.cutDrop - 10, SOUND.cutDrop + 14, .22, 200, 900)
plink(SOUND.release, .12, 1, 0, 3300)
plink(HIT, .9, 1, 0, 1150)
tone(HIT, .5, 88, .6, 9)
{ const hp = onePoleHP(2500); for (let i = 0; i < .25 * SR; i++) { const t = i / SR, v = hp(rnd()) * Math.exp(-t * 28) * .35; add(at(HIT) + i, v * (1 + rnd() * .3), v * (1 + rnd() * .3)) } }
for (let k = 0; k < 7; k++) plink(HIT + 3 + k * 2.3 + (rnd() * .5 + .5) * 2, .12 * Math.pow(.8, k), 1, rnd() * .8, 2600)
// 6. The ripple: a soft glassy shimmer that fades, then a reverse swell into the watch.
tone(HIT + 2, 5.5, 1180, .06, .45, {attack: .3, trem: .35, pan: -.2})
tone(HIT + 2, 5.5, 1770, .035, .55, {attack: .5, trem: .4, pan: .25})
swell(CUT - 40, CUT, .5, 500)
tick(CUT, .9, {heavy: .8})
// 7. Rewind: one reversed tick each time the hand passes a second backwards, plus a whirr.
for (let f = REWIND_A; f < REWIND_B + 12; f++) {
  const a = seconds(f), b = seconds(f + 1)
  if (Math.floor(a - 1e-6) !== Math.floor(b - 1e-6) && b < a) tick(f + (a - Math.ceil(b)) / (a - b), .55, {reverse: true, pan: -.15})
}
whoosh(REWIND_A - 4, REWIND_B + 6, .22, 1500, 250)

// Simple stereo room on everything, then normalise with headroom for music.
function room(x, delays, fb) {
  const lines = delays.map(d => ({buf: new Float32Array(Math.round(d * SR)), i: 0}))
  const lp = onePoleLP(5000)
  const out = new Float32Array(x.length)
  for (let n = 0; n < x.length; n++) {
    let s = 0
    for (const l of lines) { const y = l.buf[l.i]; s += y; l.buf[l.i] = lp(x[n]) + y * fb; l.i = (l.i + 1) % l.buf.length }
    out[n] = s / lines.length
  }
  return out
}
const wetL = room(L, [.0297, .0371, .0411, .0437], .72), wetR = room(R, [.0311, .0353, .0429, .0451], .72)
let peak = 0
for (let i = 0; i < LEN; i++) { L[i] += wetL[i] * .28; R[i] += wetR[i] * .28; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])) }
const norm = Math.pow(10, -3 / 20) / peak   // -3 dBFS peak
const data = Buffer.alloc(44 + LEN * 4)
data.write('RIFF', 0); data.writeUInt32LE(36 + LEN * 4, 4); data.write('WAVEfmt ', 8)
data.writeUInt32LE(16, 16); data.writeUInt16LE(1, 20); data.writeUInt16LE(2, 22); data.writeUInt32LE(SR, 24)
data.writeUInt32LE(SR * 4, 28); data.writeUInt16LE(4, 32); data.writeUInt16LE(16, 34); data.write('data', 36); data.writeUInt32LE(LEN * 4, 40)
for (let i = 0; i < LEN; i++) {
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * norm)) * 32767), 44 + i * 4)
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * norm)) * 32767), 46 + i * 4)
}
const out = path.join(path.dirname(fileURLToPath(import.meta.url)), 'assets', 'sfx.wav')
fs.mkdirSync(path.dirname(out), {recursive: true}); fs.writeFileSync(out, data)
console.log('Saved ' + out + ' (' + (LEN / SR).toFixed(3) + ' s)')
