// IconsRoom v2 — icon quality gate.  Run:  node tools/check.js [pack-name ...]
// Loads icons.js + every pack, then fails on anything that would break on the site.
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..');
global.window = {};
eval(fs.readFileSync(path.join(root, 'icons.js'), 'utf8'));
const packDir = path.join(root, 'packs');
const packs = fs.existsSync(packDir) ? fs.readdirSync(packDir).filter((f) => f.endsWith('.js')).sort() : [];
const before = new Map();
for (const p of packs) {
  const n0 = window.KI.ICONS.length;
  try { (0, eval)('var KI = window.KI;' + fs.readFileSync(path.join(packDir, p), 'utf8')); }
  catch (e) { console.error(`✗ ${p}: does not load — ${e.message}`); process.exitCode = 1; continue; }
  for (const ic of window.KI.ICONS.slice(n0)) before.set(ic.n, p);
}
const only = process.argv.slice(2);
const K = window.KI, CATS = ['Interface', 'Arrows', 'Communication', 'Social', 'Media', 'Files', 'Commerce', 'Weather', 'Nature', 'Tech', 'Travel', 'Home'];
const SOUNDS = ['glass', 'tap', 'bubble', 'thud', 'air', 'rumble', 'flame', 'crackle', 'crumple', 'shutter', 'zap', 'honk', 'ring', 'pluck', 'beep', 'click', 'pop', 'clink', 'wood', 'paper', 'static', 'sweep', 'boing'];
const names = new Set();
let bad = 0, n = 0;
for (const ic of K.ICONS) {
  const src = before.get(ic.n) || 'icons.js';
  if (only.length && !only.some((o) => src.includes(o) || ic.n === o)) continue;
  n++;
  const errs = [];
  if (!/^[a-z0-9-]+$/.test(ic.n || '')) errs.push('name must be kebab-case');
  if (names.has(ic.n)) errs.push('duplicate name'); names.add(ic.n);
  if (typeof ic.h !== 'number') errs.push('missing hue h');
  if (!ic.t) errs.push('missing search tags t');
  if (!CATS.includes(ic.cat)) errs.push(`cat "${ic.cat}" not in ${CATS.join(', ')}`);
  if (/\stransform="/.test(ic.s)) errs.push('uses a transform="" attribute (bake geometry instead; it breaks animation origins)');
  if (/<(ellipse|circle|rect)\b/.test(ic.s.replace(/class="sh"[\s\S]*?<\/g>/g, ''))) {/* allowed, but prefer paths */}
  const classes = new Set([...ic.s.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)));
  for (const [sel, d] of ic.a || []) {
    for (const c of sel.split(',').map((x) => x.trim().replace(/^\./, ''))) if (!classes.has(c)) errs.push(`animation targets .${c} but no element has that class`);
    for (const m of d.matchAll(/@([\w-]+)/g)) if (!(ic.k || {})[m[1]]) errs.push(`keyframes "${m[1]}" missing`);
    if (!/\d*\.?\d+s\b/.test(d)) errs.push(`animation for ${sel} has no duration`);
  }
  for (const [sel] of ic.b || []) for (const c of sel.split(',').map((x) => x.trim().replace(/^\./, ''))) if (!classes.has(c)) errs.push(`base style targets .${c} but no element has that class`);
  try {
    const ev = K.events(ic);
    if (!ev.length) errs.push('no sound events (snd)');
    for (const [ms, fn] of ev) { if (!SOUNDS.includes(fn)) errs.push(`unknown sound "${fn}"`); if (!(ms >= 0)) errs.push(`bad sound time ${ms}`); }
  } catch (e) { errs.push(e.message); }
  try { const c = K.css(ic, 'ki-' + ic.n); if (/undefined|NaN/.test(c)) errs.push('css contains undefined/NaN'); } catch (e) { errs.push('css: ' + e.message); }
  const ids = [...ic.s.matchAll(/\sid="(\w+)"/g)].map((m) => m[1]);
  const reserved = ['b', 'd', 'c', 'w', 'k', 'q', 'mr', 'p', 'pd', 'm', 'mx', 'o', 'bu', 'du', 's', 'r', 'sh', 'sk', 'g'];
  for (const id of [...ids, ...[...(ic.x || '').matchAll(/\sid="(\w+)"/g)].map((m) => m[1])]) if (reserved.includes(id)) errs.push(`id "${id}" clashes with a shared material id`);
  if (/NaN|undefined/.test(ic.s)) errs.push('markup contains NaN/undefined');
  if (errs.length) { bad++; console.log(`✗ ${ic.n} (${src})\n   - ${errs.join('\n   - ')}`); }
}
console.log(`\n${n - bad}/${n} icons pass${packs.length ? ` · packs: ${packs.join(', ')}` : ''}`);
if (bad) process.exitCode = 1;
