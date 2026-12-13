// Saca solo la música y los efectos del pueblo (sin voz) para mezclarlos con una voz propia.
import fs from 'node:fs';
import { score } from './scripts/sound.mjs';
const [plan, out] = process.argv.slice(2);
const p = JSON.parse(fs.readFileSync(plan)); p.lines = [];
const dir = fs.mkdtempSync('/tmp/claude-0/s/741189366510/scratchpad/musica-');
fs.copyFileSync(score(p, dir, null, p.duration), out);
