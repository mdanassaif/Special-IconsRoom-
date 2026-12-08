# IconsRoom v2 icon guide

Every icon is an **original** 3D object drawn on a 64×64 grid. It has its own motion and its own synthesised sound, and the sound is timed to the motion. Never copy or trace another icon set or a brand's artwork (Apple, Airbnb, Lucide, Heroicons, Jiggicons, Lively Kit, etc.). Draw your own geometry.

Read `icons.js` first. The 28 icons there are the quality bar. `bell`, `lock`, `camera`, `mail`, `gift` and `droplet` are good references.

## File format: a pack

Each pack is one file in `packs/<name>.js`:

```js
(() => {
  const { C, RR, DROP, SPARK, CAPS, M, SPEC, SHADOW, star, gear, EIO, OUT, f } = KI.h;
  KI.add([
    { n: 'icon-name', t: 'search tags words', cat: 'Media', h: 250, h2: 30,
      s: `...markup...`,
      x: `<clipPath id="cp"><path d="..."/></clipPath>`,  // optional extra defs
      b: [['.part', 'transform-origin:50% 100%']],          // base (resting) styles
      a: [['.part', `@move 1.1s ${EIO}`], ['.other', `@pop .6s ${OUT} .3s`]],
      k: { move: '0%,100%{transform:none}12%{...}', pop: '...' },
      snd: [['.part@30', 'thud', 110, .7], ['.other@40', 'glass', 1568, .5, 1]] },
  ]);
})();
```

- `n` is a kebab-case name and must be unique across all packs.
- `cat` is one of: Interface, Arrows, Communication, Social, Media, Files, Commerce, Weather, Nature, Tech, Travel, Home.
- `h` is the main hue (oklch hue, 0–360). `h2` is an optional second hue.

## Helpers (`KI.h`)

- `C(cx,cy,r)`, `RR(x,y,w,h,r)`: circle and rounded-rect **path data**. `DROP(cx,cy,scale)`, `SPARK(cx,cy,r)` for a 4-point sparkle, `CAPS(x1,y1,x2,y2,radius)` for a capsule. `star(cx,cy,R,r)` returns points; `gear(cx,cy,R,r,teeth)` returns a path.
- `M(d, material = 'b', extraAttrs = '')`: draws a shape as a lit 3D surface (body + shine + rim light). Use it for almost every shape.
- `SPEC(cx,cy,rx,ry,rotDeg,opacity)`: a crisp white specular highlight. Put one or two on the top-left of glossy parts.
- `SHADOW(cx=32, cy=59, rx=17)`: the two-layer contact shadow, class `sh`. Add it **first** in the markup for anything that sits on the ground, and animate `.sh` with the object: it shrinks when the object lifts and spreads when it lands.
- `EIO` is an ease-in-out cubic-bezier and `OUT` is an ease-out cubic-bezier.

## Materials (pass the id as `M(d, id)`)

| id | material |
|---|---|
| `b` | main colour (hue `--h`), lit sphere-like volume |
| `d` | darker version of the main colour |
| `c` | second colour (hue `--h2`) |
| `w` | white glossy plastic / porcelain |
| `k` | neutral grey plastic |
| `q` | black leather / dark rubber |
| `mr` | chrome (radial, for round metal) |
| `m` | brushed metal (vertical bands) · `mx` = horizontal bands (good for strokes) |
| `p` | paper / plaster / cream · `pd` = shaded paper fold |
| `o` | wood |
| `bu` / `du` | main colour / dark, in user space (continuous across several shapes, e.g. facets) |

To mix materials like a real object, use metal for hinges, knobs and rings, paper for paper, wood for handles, and colour for the hero part. Most icons should use **two or three materials**.

## Drawing rules

1. **One light, from the top-left.** Highlights (SPEC) go top-left and shadows fall bottom-right.
2. Keep the object inside roughly x 5–59, y 4–57. The shadow sits at about y 59.
3. **Never use a `transform="..."` attribute.** Bake rotation into the path coordinates (compute the points in JS). The quality gate fails on it.
4. The id `cp` is free for a `clipPath` in `x`. Don't reuse the material ids.
5. Use a solid, chunky silhouette, readable at 32px. Draw parts as separate groups `<g class="name">` only if they move separately.
6. Gooey/liquid: wrap the blobs in `<g filter="url(#g)">` with plain fills, then draw shine on top outside the filter (see `droplet`, `flame`, `loader`).

## Motion rules

- Total length **0.8–1.5 s**. Every keyframe set starts and ends at rest (`0%,100%{transform:none}`), so the icon returns to its resting pose.
- Use **anticipation** at about 8–14% (a small move opposite to the main action), then the action, then **overshoot and settle** (2–3 diminishing wobbles).
- Use **squash and stretch** on impacts (`scale(1.12,.88)`), with the transform-origin at the contact point (often `50% 100%`).
- Use **follow-through**: secondary parts lag the main part by 40–120 ms (a delay or offset keyframes).
- Keep it to one clear idea per icon: the thing does what it is (a key turns, a page flips, a coin flips, a plant grows).
- Stay subtle enough for UI. Nothing should leave the 64 box for more than about 20% of the time.
- Elements that only appear during motion (sparkles, particles) get `opacity:0` in `b`.
- Transform origins default to the element's own centre (`transform-box: fill-box`). Set `transform-origin` in `b` for hinges and pivots.

## Sound rules

Anchor each sound to the frame where it happens: `'.selector@percent'` means that animation's delay plus that percent of its duration. The selector must be one of the selectors in `a`, written exactly the same.

**Sound like the object, not like "UI".** Ask what the real thing sounds like: a megaphone honks, a phone rings, a coin clinks, a pencil taps wood, a page flicks. `glass` is a struck bell/glass tone: use it only for bells, glass, chimes and sparkles. Never use it as a generic "ding". At most one `glass` per icon, unless the object is a bell or a chime.

| sound | args | sounds like | use for |
|---|---|---|---|
| `click` | vol, bright(0.5–1.5) | crisp mechanical click | switches, latches, buttons, shutters, keys pressed |
| `tap` | freq 1000–4000, vol | tiny soft contact | light touches, ticks, small parts settling |
| `wood` | freq 300–1200, vol | wooden knock | wood, pencil, cardboard, furniture, landings on wood |
| `thud` | freq 60–200, vol | heavy soft landing | weight, impacts, things landing |
| `clink` | freq 2000–5000, vol | small metal (coin, key, clip) | coins, keys, chrome parts, crowns, rings, cans |
| `paper` | dur 0.1–0.4, vol | page flick, envelope | paper, pages, cards, receipts, folders |
| `crumple` | dur | paper scrunch | rubbish, bags, crumpling |
| `pop` | freq 300–900, vol | cork / bubble-wrap pop | badges appearing, confetti, things popping out |
| `bubble` | freq, vol | water blip | liquid, drops, soft bubbles |
| `boing` | freq 150–400, vol, dur | spring | springs, paperclips, rubbery bounces |
| `sweep` | f0, f1, vol, dur | tonal zip up/down | arrows, sliders, things rising/falling, swaps |
| `air` | dur s, fromHz, toHz, vol | whoosh | fast motion through air, throws, flights |
| `honk` | freq 200–500, vol, dur | buzzy horn | megaphone, horns, car horn, buzzers |
| `ring` | freq 1200–2000, vol, dur | old phone bell trill | phones, alarms |
| `beep` | freq 500–2000, vol, dur | electronic beep | devices, games, tv, radio, printers, batteries, gamepads |
| `static` | dur, vol | radio/tv hiss | radio tuning, tv switching |
| `pluck` | freq, vol, decay | plucked string | guitar, harp, strings |
| `glass` | freq, vol, decay | struck bell / glass | bells, glasses, chimes, sparkles ONLY |
| `rumble` | dur, vol | engine, low noise | engines, rockets, motors |
| `flame` | dur, vol | fire | fire |
| `crackle` | dur | sparks | fire, electricity |
| `shutter` | — | camera shutter | cameras |
| `zap` | — | electric zap | electricity |

- Tonal notes (glass, beep, pluck, sweep ends, ring) stay on the pentatonic scale: 523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.5, 1568, 1760, 2093, 2349, 2637, 3136. That way icons sound good together.
- Use 2–5 events per icon. Volumes are mostly 0.3–0.8. One main sound (the key action) gets the highest volume, and every event sits exactly on the keyframe where that contact or motion happens.
- Keep noise sounds (air, rumble, paper, static) short and quiet. They are texture, not the main sound.

## Verify every icon before you finish

1. `node tools/check.js <your-pack-file-name>` must pass with zero errors.
2. Render a frame sheet. The local server runs on port 4173:
   ```
   "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu --hide-scrollbars --window-size=700,1250 --virtual-time-budget=2000 --screenshot=/tmp/<pack>-frames.png "http://localhost:4173/frames.html#name1,name2,name3"
   ```
   Then **look at the PNG** with the Read tool. It shows each icon at 0, 12, 26, 40, 55, 70 and 85% of its animation.
3. Check the frame sheet:
   - Does the icon read as the object at a glance?
   - Is it lit from the top-left?
   - Is nothing broken, detached or flying off?
   - Does the motion visibly have anticipation, action and settle?
   - Does it match the 28 base icons in quality?

   Fix, re-render and repeat until all answers are yes.

## After adding or changing sounds: level them

Run `node tools/levels.mjs` with the site served on port 4173. It renders every icon's sound offline and rewrites `sound-levels.js`, so all icons play at the same loudness. Then run `node tools/levels.mjs --check`. The spread should stay within about ±3 dB of the target.
