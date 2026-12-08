/* IconsRoom v2 — 3D set. Original 64×64 icons drawn for this project.
   Material: layered gradients (body, shine, rim light) + contact shadow, coloured by --h / --h2 (oklch hue).
   Motion: pure CSS keyframes using anticipation, squash & stretch, overshoot and follow-through.
   Sound: `snd` lists events in ms, timed to the frames where the motion lands. */
(function (global) {
  // ---------- geometry helpers ----------
  const f = (n) => +n.toFixed(2);
  const C = (cx, cy, r) => `M${f(cx - r)} ${cy}a${r} ${r} 0 1 0 ${f(2 * r)} 0a${r} ${r} 0 1 0 ${f(-2 * r)} 0Z`;
  const RR = (x, y, w, h, r) => `M${x + r} ${y}h${f(w - 2 * r)}a${r} ${r} 0 0 1 ${r} ${r}v${f(h - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${r}h${f(-(w - 2 * r))}a${r} ${r} 0 0 1 ${-r} ${-r}v${f(-(h - 2 * r))}a${r} ${r} 0 0 1 ${r} ${-r}Z`;
  const DROP = (cx, cy, s) => `M${cx} ${f(cy - 9 * s)}C${f(cx + 1.5 * s)} ${f(cy - 5 * s)} ${f(cx + 6 * s)} ${f(cy - 1 * s)} ${f(cx + 6 * s)} ${f(cy + 2.5 * s)}a${f(6 * s)} ${f(6 * s)} 0 0 1 ${f(-12 * s)} 0C${f(cx - 6 * s)} ${f(cy - 1 * s)} ${f(cx - 1.5 * s)} ${f(cy - 5 * s)} ${cx} ${f(cy - 9 * s)}Z`;
  const SPARK = (cx, cy, r) => `M${cx} ${f(cy - r)}Q${f(cx + r * .16)} ${f(cy - r * .16)} ${f(cx + r)} ${cy}Q${f(cx + r * .16)} ${f(cy + r * .16)} ${cx} ${f(cy + r)}Q${f(cx - r * .16)} ${f(cy + r * .16)} ${f(cx - r)} ${cy}Q${f(cx - r * .16)} ${f(cy - r * .16)} ${cx} ${f(cy - r)}Z`;

  // glass material: body gradient + shine + rim light
  const M = (d, m = 'b', extra = '') =>
    `<path d="${d}" fill="url(#${m})"${extra}/><path d="${d}" fill="url(#s)"${extra}/><path d="${d}" stroke="url(#r)" stroke-width="1"${extra}/>`;
  const SPEC = (cx, cy, rx, ry, rot = -30, o = .75) => {
    const a = rot * Math.PI / 180, dx = f(rx * Math.cos(a)), dy = f(rx * Math.sin(a));
    return `<path d="M${f(cx + dx)} ${f(cy + dy)}A${rx} ${ry} ${rot} 1 0 ${f(cx - dx)} ${f(cy - dy)}A${rx} ${ry} ${rot} 1 0 ${f(cx + dx)} ${f(cy + dy)}Z" fill="#fff" opacity="${o}"/>`;
  };
  // capsule between two points, radius w (used for sun rays)
  const CAPS = (x1, y1, x2, y2, w) => {
    const L = Math.hypot(x2 - x1, y2 - y1), nx = -(y2 - y1) / L * w, ny = (x2 - x1) / L * w;
    return `M${f(x1 + nx)} ${f(y1 + ny)}L${f(x2 + nx)} ${f(y2 + ny)}A${w} ${w} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)}L${f(x1 - nx)} ${f(y1 - ny)}A${w} ${w} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)}Z`;
  };
  const SHADOW = (cx = 32, cy = 59, rx = 17) => `<g class="sh"><ellipse cx="${cx + 1.5}" cy="${cy}" rx="${rx + 3}" ry="4" fill="url(#sh)"/><ellipse cx="${cx + .8}" cy="${cy - .6}" rx="${f(rx * .62)}" ry="1.9" fill="url(#sk)"/></g>`;

  function star(cx, cy, R, r) {
    const p = [];
    for (let k = 0; k < 10; k++) { const a = (-90 + k * 36) * Math.PI / 180, rr = k % 2 ? r : R; p.push([f(cx + Math.cos(a) * rr), f(cy + Math.sin(a) * rr)]); }
    return p;
  }
  function gear(cx, cy, R, r, teeth) {
    let d = ''; const n = teeth * 4;
    for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 - Math.PI / 2 + Math.PI / n, rr = k % 4 < 2 ? R : r; d += (k ? 'L' : 'M') + f(cx + Math.cos(a) * rr) + ' ' + f(cy + Math.sin(a) * rr); }
    return d + 'Z';
  }

  // shared defs (ids get a per-instance suffix when rendered)
  // One light from the top-left. Each material: highlight -> mid -> core shadow -> reflected light at the far edge.
  const RAD = (id, stops, fx = .3, fy = .2) => `<radialGradient id="${id}" cx=".42" cy=".36" r=".8" fx="${fx}" fy="${fy}">${stops}</radialGradient>`;
  const ST = (o, c) => `<stop offset="${o}" style="stop-color:${c}"/>`;
  const MAT = (L, C, H) => ST(0, `oklch(${L[0]} ${C * .35} ${H})`) + ST(.32, `oklch(${L[1]} ${C * .8} ${H})`) + ST(.72, `oklch(${L[2]} ${C} ${H})`) + ST(.9, `oklch(${L[3]} ${C * .95} ${H})`) + ST(1, `oklch(${L[4]} ${C * .85} ${H})`);
  const DEFS = `<defs>
${RAD('b', MAT([.97, .84, .64, .55, .64], .18, 'var(--h)'))}
${RAD('d', MAT([.82, .66, .48, .4, .48], .17, 'var(--h)'))}
${RAD('c', MAT([.98, .87, .68, .6, .68], .17, 'var(--h2)'))}
${RAD('w', ST(0, '#fff') + ST(.4, 'oklch(.97 .008 var(--h))') + ST(.78, 'oklch(.82 .025 var(--h))') + ST(.92, 'oklch(.76 .03 var(--h))') + ST(1, 'oklch(.84 .025 var(--h))'))}
${RAD('k', ST(0, '#f4f4f6') + ST(.4, '#d9dadf') + ST(.78, '#b3b5bd') + ST(.92, '#a2a4ad') + ST(1, '#b8bac2'))}
${RAD('q', ST(0, '#5b5d66') + ST(.4, '#34363d') + ST(.8, '#1d1e23') + ST(1, '#2c2d33'))}
${RAD('mr', ST(0, '#ffffff') + ST(.25, '#e3e6ea') + ST(.5, '#9aa0a9') + ST(.7, '#eef0f3') + ST(.88, '#6b717b') + ST(1, '#9ca2ab'))}
${RAD('p', ST(0, '#fffefb') + ST(.5, '#f6f1e7') + ST(.85, '#ddd5c5') + ST(1, '#e8e1d3'))}
<linearGradient id="pd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9e2d3"/><stop offset="1" stop-color="#c9bfab"/></linearGradient>
<linearGradient id="m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfcfd"/><stop offset=".3" stop-color="#c3c8d0"/><stop offset=".48" stop-color="#f1f3f6"/><stop offset=".78" stop-color="#8d939d"/><stop offset="1" stop-color="#5a606a"/></linearGradient>
<linearGradient id="mx" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6d737d"/><stop offset=".22" stop-color="#eef0f3"/><stop offset=".42" stop-color="#a4aab3"/><stop offset=".66" stop-color="#fafbfc"/><stop offset="1" stop-color="#5e646e"/></linearGradient>
<linearGradient id="o" x1="0" y1="0" x2="1" y2=".3"><stop offset="0" stop-color="#d9a46c"/><stop offset=".5" stop-color="#b47640"/><stop offset="1" stop-color="#7f4c24"/></linearGradient>
<linearGradient id="bu" gradientUnits="userSpaceOnUse" x1="14" y1="6" x2="50" y2="58"><stop offset="0" style="stop-color:oklch(.95 .08 var(--h))"/><stop offset=".5" style="stop-color:oklch(.8 .16 var(--h))"/><stop offset="1" style="stop-color:oklch(.58 .18 var(--h))"/></linearGradient>
<linearGradient id="du" gradientUnits="userSpaceOnUse" x1="14" y1="6" x2="50" y2="58"><stop offset="0" style="stop-color:oklch(.78 .15 var(--h))"/><stop offset="1" style="stop-color:oklch(.48 .17 var(--h))"/></linearGradient>
<radialGradient id="s" cx=".3" cy=".17" r=".42"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".6" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="r" x1=".15" y1="0" x2=".85" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".16"/></linearGradient>
<radialGradient id="sh"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<radialGradient id="sk"><stop offset="0" stop-color="#000" stop-opacity=".42"/><stop offset=".6" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
<filter id="g" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2"/><feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter>
`;

  const EIO = 'cubic-bezier(.45,0,.25,1)';
  const OUT = 'cubic-bezier(.22,1,.36,1)';

  const ICONS = [
    // ---------------------------------------------------------------- bell
    { n: 'bell', t: 'notification alert ring alarm', cat: 'Communication', h: 78,
      s: `${SHADOW(32, 59, 15)}<g class="sw">${M(C(32, 8.5, 3.4), 'mr')}<g class="cl">${M(C(32, 50.5, 5), 'mr')}</g>${M('M32 9c-9.6 0-15.5 7.4-15.5 16.4v9.4c0 2.3-1 4.5-2.7 6l-2.3 2.1c-1.2 1.1-.4 3.1 1.2 3.1h38.6c1.6 0 2.4-2 1.2-3.1l-2.3-2.1c-1.7-1.5-2.7-3.7-2.7-6v-9.4C47.5 16.4 41.6 9 32 9z')}<path d="M14.2 44.2c0-1.6 8-2.6 17.8-2.6s17.8 1 17.8 2.6-8 2.4-17.8 2.4-17.8-.8-17.8-2.4z" fill="url(#d)" opacity=".55"/>${SPEC(24, 19, 4, 2.2, -55)}${SPEC(20.5, 30, 1.3, 5, 0, .5)}</g>`,
      b: [['.sw', 'transform-origin:50% 0'], ['.cl', 'transform-origin:50% -60%']],
      a: [['.sw', `@ring 1.1s ${EIO}`], ['.cl', `@clap 1.1s ${EIO}`], ['.sh', `@shd 1.1s ${EIO}`]],
      k: { ring: '0%,100%{transform:rotate(0)}10%{transform:rotate(-7deg)}26%{transform:rotate(17deg)}42%{transform:rotate(-13deg)}57%{transform:rotate(8deg)}72%{transform:rotate(-4deg)}86%{transform:rotate(1.5deg)}',
           clap: '0%,100%{transform:rotate(0)}14%{transform:rotate(10deg)}30%{transform:rotate(-20deg)}46%{transform:rotate(16deg)}61%{transform:rotate(-9deg)}76%{transform:rotate(4deg)}',
           shd: '0%,100%{transform:none}26%{transform:translateX(3px) scaleX(.92)}42%{transform:translateX(-2.5px) scaleX(.94)}57%{transform:translateX(1.5px)}' },
      snd: [['.cl@30', 'glass', 1568, 1, 1.6], ['.cl@46', 'glass', 1568, .7, 1.3], ['.cl@61', 'glass', 1568, .4, 1], ['.cl@76', 'glass', 1568, .18, .8]] },

    // ---------------------------------------------------------------- heart
    { n: 'heart', t: 'like love favourite health', cat: 'Social', h: 8,
      s: `${SHADOW(32, 59, 15)}<g class="m1">${M('M44 11.5c0 0-6-3.6-6-7.4 0-2 1.6-3.5 3.4-3.5 1.2 0 2.1.6 2.6 1.6.5-1 1.4-1.6 2.6-1.6 1.8 0 3.4 1.5 3.4 3.5 0 3.8-6 7.4-6 7.4z')}</g><g class="m2">${M('M20 11.5c0 0-5-3-5-6.2 0-1.7 1.3-2.9 2.8-2.9 1 0 1.8.5 2.2 1.3.4-.8 1.2-1.3 2.2-1.3 1.5 0 2.8 1.2 2.8 2.9 0 3.2-5 6.2-5 6.2z', 'c')}</g><g class="ht">${M('M32 55S7.5 41.4 7.5 24c0-8.3 6.2-13.9 13.4-13.9 4.7 0 8.7 2.4 11.1 6.3 2.4-3.9 6.4-6.3 11.1-6.3 7.2 0 13.4 5.6 13.4 13.9C56.5 41.4 32 55 32 55z')}${SPEC(19, 20, 5.5, 2.8, -40)}${SPEC(15.5, 27, 1.4, 1.4, 0, .6)}</g>`,
      h2: 340,
      b: [['.ht', 'transform-origin:50% 92%'], ['.m1,.m2', 'opacity:0']],
      a: [['.ht', `@pump 1s ${EIO}`], ['.sh', `@shd 1s ${EIO}`], ['.m1', `@fly1 .9s ${OUT} .25s`], ['.m2', `@fly2 .9s ${OUT} .38s`]],
      k: { pump: '0%,100%{transform:none}12%{transform:scale(1.07,.88)}26%{transform:scale(.9,1.14) translateY(-3px)}40%{transform:scale(1.15,.9)}54%{transform:scale(.95,1.06)}68%{transform:scale(1.04,.97)}82%{transform:scale(.99,1.01)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(1.08)}26%{transform:scaleX(.8)}40%{transform:scaleX(1.12)}',
           fly1: '0%{opacity:0;transform:translate(-8px,22px) scale(.3)}25%{opacity:1}100%{opacity:0;transform:translate(0,0) scale(1.1)}',
           fly2: '0%{opacity:0;transform:translate(8px,22px) scale(.3)}25%{opacity:1}100%{opacity:0;transform:translate(0,0) scale(1.1)}' },
      snd: [['.ht@12', 'thud', 70, .8], ['.ht@40', 'thud', 95, 1], ['.m1@25', 'pop', 700, .45], ['.m2@25', 'pop', 880, .35]] },

    // ---------------------------------------------------------------- send
    { n: 'send', t: 'paper plane message share', cat: 'Communication', h: 245,
      s: `${SHADOW(30, 59, 16)}<g class="pl">${M('M56.5 7.5 6.5 29.5c-1.7.8-1.6 3.2.1 3.8l19.8 6.4z', 'p')}${M('M56.5 7.5 26.4 39.7l11.9 15.6c1.1 1.5 3.4 1.1 4-.6z', 'p')}<path d="M56.5 7.5 26.4 39.7l11.9 15.6c1.1 1.5 3.4 1.1 4-.6z" fill="url(#pd)" opacity=".55"/><path d="M26.4 39.7l3 13.8 6.3-6.7z" fill="url(#pd)"/><path d="M56.5 7.5 26.4 39.7" style="stroke:oklch(.62 .16 var(--h))" stroke-width="1.4" stroke-linecap="round"/>${SPEC(22, 26, 6, 1.6, -24, .6)}</g>`,
      a: [['.pl', `@fly 1.15s ${EIO}`], ['.sh', `@shd 1.15s ${EIO}`]],
      k: { fly: '0%,100%{transform:none;opacity:1}12%{transform:translate(-4px,4px) rotate(-8deg) scale(.96)}38%{transform:translate(30px,-30px) rotate(4deg) scale(.55);opacity:0}39%{transform:translate(-30px,30px) scale(.55);opacity:0}66%{transform:translate(3px,-3px) rotate(3deg) scale(1.04);opacity:1}80%{transform:translate(-1px,1px) rotate(-1deg)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:scaleX(1.06)}38%,39%{transform:scaleX(.3);opacity:0}66%{transform:scaleX(1.05);opacity:1}' },
      snd: [['.pl@0', 'paper', .12, .5], ['.pl@12', 'air', .3, 500, 3200, .8], ['.pl@66', 'paper', .1, .6], ['.pl@66', 'tap', 2400, .35]] },

    // ---------------------------------------------------------------- toggle
    { n: 'toggle', t: 'switch on off setting', cat: 'Interface', h: 148,
      s: `${SHADOW(32, 52, 24)}${M(RR(5, 19, 54, 28, 14), 'k')}<g class="on">${M(RR(5, 19, 54, 28, 14))}</g><g class="kn">${M(C(19, 33, 10.5), 'w')}${SPEC(15.5, 28.5, 3.6, 2, -35, .9)}</g>`,
      b: [['.on', 'opacity:0']],
      a: [['.kn', `@slide 1.2s ${EIO}`], ['.on', `@fill 1.2s ease`]],
      k: { slide: '0%,100%{transform:none}10%{transform:translateX(-1px) scale(.94,1.05)}27%{transform:translateX(18px) scale(1.22,.88)}38%{transform:translateX(26px) scale(.92,1.06)}48%,62%{transform:translateX(26px)}76%{transform:translateX(9px) scale(1.18,.90)}86%{transform:translateX(-.7px) scale(.95,1.04)}94%{transform:translateX(.4px)}',
           fill: '0%,12%,92%,100%{opacity:0}38%,62%{opacity:1}' },
      snd: [['.kn@10', 'click', .4, 1], ['.kn@38', 'click', .8, 1.25], ['.kn@38', 'pop', 660, .3], ['.kn@86', 'click', .55, .85]] },

    // ---------------------------------------------------------------- drop
    { n: 'droplet', t: 'water liquid drop rain humidity', cat: 'Weather', h: 225,
      s: `${SHADOW(32, 59, 13)}<g filter="url(#g)"><g class="dp"><path d="M32 7C30 11 15 26.5 15 38.5a17 17 0 0 0 34 0C49 26.5 34 11 32 7z" fill="url(#b)"/></g><g class="s1">${'<path d="' + C(32, 50, 3) + '" fill="url(#b)"/>'}</g><g class="s2">${'<path d="' + C(32, 50, 2.6) + '" fill="url(#b)"/>'}</g><g class="s3">${'<path d="' + C(32, 50, 2.2) + '" fill="url(#b)"/>'}</g></g><g class="dp">${'<path d="M32 7C30 11 15 26.5 15 38.5a17 17 0 0 0 34 0C49 26.5 34 11 32 7z" fill="url(#s)"/><path d="M32 7C30 11 15 26.5 15 38.5a17 17 0 0 0 34 0C49 26.5 34 11 32 7z" stroke="url(#r)" stroke-width="1"/>'}${SPEC(23.5, 36, 2.4, 5, 18, .8)}${SPEC(25, 46, 1.3, 1.3, 0, .55)}</g>`,
      b: [['.dp', 'transform-origin:50% 100%'], ['.s1,.s2,.s3', 'opacity:0']],
      a: [['.dp', `@splash 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`], ['.s1', `@j1 .8s ${OUT} .3s`], ['.s2', `@j2 .8s ${OUT} .3s`], ['.s3', `@j3 .8s ${OUT} .32s`]],
      k: { splash: '0%,100%{transform:none}14%{transform:translateY(-7px) scale(.9,1.1)}30%{transform:translateY(0) scale(1.22,.76)}44%{transform:translateY(-3px) scale(.9,1.12)}58%{transform:scale(1.07,.94)}72%{transform:scale(.97,1.03)}86%{transform:scale(1.01,.99)}',
           shd: '0%,100%{transform:none}14%{transform:scaleX(.8)}30%{transform:scaleX(1.25)}44%{transform:scaleX(.9)}',
           j1: '0%{opacity:0;transform:none}10%{opacity:1}100%{opacity:0;transform:translate(-17px,-12px) scale(.4)}',
           j2: '0%{opacity:0;transform:none}10%{opacity:1}100%{opacity:0;transform:translate(17px,-14px) scale(.4)}',
           j3: '0%{opacity:0;transform:none}10%{opacity:1}100%{opacity:0;transform:translate(3px,-26px) scale(.3)}' },
      snd: [['.dp@14', 'air', .14, 900, 300, .15], ['.dp@30', 'bubble', 620, 1], ['.s1@10', 'bubble', 1320, .45], ['.s3@10', 'bubble', 1760, .3]] },

    // ---------------------------------------------------------------- check
    { n: 'check', t: 'done success verified complete', cat: 'Interface', h: 150,
      x: `<clipPath id="cp"><path d="${C(32, 30, 23)}"/></clipPath>`,
      s: `${SHADOW(32, 59, 16)}<g class="bd">${M(C(32, 30, 23))}<g clip-path="url(#cp)"><path class="gl" d="M10 60 36 0h9L19 60z" fill="#fff" opacity=".45"/></g>${SPEC(20.5, 17.5, 6, 2.6, -40, .7)}<path class="ck" pathLength="1" d="M20.5 30.5l7.8 7.8L44 22.8" stroke="#fff" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      b: [['.ck', 'stroke-dasharray:1'], ['.gl', 'transform:translateX(-40px)']],
      a: [['.bd', `@pop .9s ${EIO}`], ['.sh', `@shd .9s ${EIO}`], ['.ck', `@draw .32s cubic-bezier(.6,0,.3,1) .22s`], ['.gl', `@sweep .6s ${OUT} .4s`]],
      k: { pop: '0%,100%{transform:none}14%{transform:scale(.84)}40%{transform:scale(1.12)}58%{transform:scale(.96)}76%{transform:scale(1.02)}',
           shd: '0%,100%{transform:none}14%{transform:scaleX(.85)}40%{transform:scaleX(1.12)}',
           draw: '0%{stroke-dashoffset:1}100%{stroke-dashoffset:0}',
           sweep: '0%{transform:translateX(-40px)}100%{transform:translateX(40px)}' },
      snd: [['.bd@14', 'tap', 2000, .35], ['.bd@40', 'pop', 523.25, .55], ['.ck@50', 'sweep', 784, 1568, .5, .12], ['.ck@100', 'glass', 1568, .6, 1.1]] },

    // ---------------------------------------------------------------- star
    { n: 'star', t: 'favourite rating award', cat: 'Social', h: 70,
      s: (() => {
        const p = star(32, 32, 25, 11);
        let facets = '';
        for (let k = 0; k < 10; k++) { const a = p[k], b = p[(k + 1) % 10]; facets += `<path d="M32 32L${a[0]} ${a[1]}L${b[0]} ${b[1]}Z" fill="url(#${k % 2 ? 'bu' : 'du'})"/>`; }
        const outline = 'M' + p.map((q) => q.join(' ')).join('L') + 'Z';
        return `${SHADOW(32, 59, 15)}<g class="sp1"><path d="${SPARK(53, 12, 4.5)}" fill="url(#c)"/></g><g class="sp2"><path d="${SPARK(10, 18, 3.5)}" fill="url(#c)"/></g><g class="sp3"><path d="${SPARK(52, 46, 3)}" fill="url(#c)"/></g><g class="st"><path d="${outline}" stroke="url(#du)" stroke-width="4.5" stroke-linejoin="round" fill="url(#du)"/>${facets}<path d="${outline}" fill="url(#s)" opacity=".7"/><path d="${outline}" stroke="url(#r)" stroke-width="1" stroke-linejoin="round"/></g>`;
      })(),
      h2: 55,
      b: [['.sp1,.sp2,.sp3', 'opacity:0']],
      a: [['.st', `@twirl 1.1s ${EIO}`], ['.sh', `@shd 1.1s ${EIO}`], ['.sp1', `@tw .7s ${OUT} .35s`], ['.sp2', `@tw .7s ${OUT} .45s`], ['.sp3', `@tw .7s ${OUT} .55s`]],
      k: { twirl: '0%{transform:none}14%{transform:rotate(-14deg) scale(.86)}52%{transform:rotate(84deg) scale(1.14)}70%{transform:rotate(68deg) scale(.97)}86%{transform:rotate(73deg) scale(1.01)}100%{transform:rotate(72deg)}',
           shd: '0%,100%{transform:none}14%{transform:scaleX(.9)}52%{transform:scaleX(1.12)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.6) rotate(45deg)}' },
      snd: [['.st@14', 'air', .35, 400, 2600, .35], ['.st@52', 'glass', 2093, .55, 1], ['.sp1@40', 'glass', 2637, .45, 1], ['.sp2@40', 'glass', 3136, .4, 1], ['.sp3@40', 'glass', 4186, .3, 1.2]] },

    // ---------------------------------------------------------------- trash
    { n: 'trash', t: 'delete bin remove garbage', cat: 'Interface', h: 18,
      s: `${SHADOW(32, 59, 15)}<g class="pb">${M(C(36, 8, 5.5), 'w')}</g><g class="cn">${M('M15 23h34l-2.6 29.6a5 5 0 0 1-5 4.4H22.6a5 5 0 0 1-5-4.4z')}<path d="M25 30v19M32 30v19M39 30v19" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" stroke-linecap="round"/>${SPEC(20, 30, 1.4, 6, 4, .6)}</g><g class="ld">${M(RR(26, 9, 12, 7, 3.5), 'mr')}${M(RR(10, 15, 44, 8, 4), 'm')}</g>`,
      b: [['.ld', 'transform-origin:12% 100%'], ['.cn', 'transform-origin:50% 100%'], ['.pb', 'opacity:0']],
      a: [['.ld', `@lid 1.2s ${EIO}`], ['.pb', `@ball 1.2s cubic-bezier(.5,0,.8,.4)`], ['.cn', `@can 1.2s ${EIO}`]],
      k: { lid: '0%,100%{transform:none}10%{transform:translateY(1px)}26%{transform:translate(-1px,-7px) rotate(-22deg)}36%,56%{transform:translate(-1px,-6px) rotate(-18deg)}70%{transform:translateY(0) rotate(3deg)}82%{transform:rotate(-1deg)}',
           ball: '0%,24%{opacity:0;transform:translateY(-10px)}30%{opacity:1;transform:translateY(-10px)}54%{opacity:1;transform:translateY(22px) scale(.9,1.1)}55%,100%{opacity:0;transform:translateY(22px)}',
           can: '0%,52%,100%{transform:none}60%{transform:scale(1.06,.92)}70%{transform:scale(.98,1.03)}80%{transform:scale(1.01,.99)}' },
      snd: [['.ld@10', 'click', .5, .9], ['.ld@26', 'clink', 2600, .3], ['.pb@54', 'thud', 110, .8], ['.pb@54', 'crumple', .3], ['.ld@70', 'clink', 2200, .5], ['.ld@70', 'thud', 180, .3]] },

    // ---------------------------------------------------------------- lock
    { n: 'lock', t: 'secure password private unlock', cat: 'Interface', h: 72,
      s: `${SHADOW(32, 59, 17)}<g class="sk"><path d="M21 31V21a11 11 0 0 1 22 0v10" stroke="url(#mx)" stroke-width="6.5" stroke-linecap="round"/><path d="M19.6 22a12.4 12.4 0 0 1 9-11.4" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".9"/></g><g class="bd">${M(RR(11, 28, 42, 29, 9))}${SPEC(19, 33, 5, 1.6, -8, .7)}<g class="kh"><path d="M32 37.5a4.3 4.3 0 0 0-2.2 8V50a2.2 2.2 0 0 0 4.4 0v-4.5a4.3 4.3 0 0 0-2.2-8z" style="fill:oklch(.38 .1 var(--h))"/></g></g>`,
      b: [['.sk', 'transform-origin:100% 100%'], ['.bd', 'transform-origin:50% 100%'], ['.kh', 'transform-origin:50% 30%']],
      a: [['.sk', `@open 1.1s ${EIO}`], ['.bd', `@body 1.1s ${EIO}`], ['.kh', `@key 1.1s ${EIO}`]],
      k: { open: '0%,100%{transform:none}14%{transform:translateY(1px)}32%{transform:translateY(-8px)}44%,72%{transform:translateY(-8px) rotate(-22deg)}86%{transform:translateY(0) rotate(2deg)}',
           body: '0%,100%{transform:none}14%{transform:scale(1.03,.95)}32%{transform:scale(.98,1.03)}44%{transform:none}86%{transform:scale(1.03,.96)}',
           key: '0%,100%{transform:none}8%,80%{transform:rotate(0)}24%,72%{transform:rotate(90deg)}' },
      snd: [['.kh@24', 'clink', 3600, .5], ['.sk@32', 'click', .8, 1.1], ['.sk@32', 'clink', 2400, .35], ['.sk@86', 'click', 1, .8], ['.sk@86', 'thud', 160, .35]] },

    // ---------------------------------------------------------------- mail
    { n: 'mail', t: 'email envelope inbox letter', cat: 'Communication', h: 225,
      s: `${SHADOW(32, 59, 21)}<g class="ev">${M(RR(7, 19, 50, 36, 8), 'pd')}<g class="fb"><path d="M12 19h40c1.5 0 2.2-1.8 1-2.8L32 1 11 16.2c-1.2 1-.5 2.8 1 2.8z" fill="url(#pd)"/></g><g class="lt">${M(RR(13, 15, 38, 30, 4), 'w')}<path d="M19 23h18M19 28h26M19 33h20" style="stroke:oklch(.7 .1 var(--h))" stroke-width="2.4" stroke-linecap="round"/></g>${M('M7 30.5 32 45l25-14.5V47a8 8 0 0 1-8 8H15a8 8 0 0 1-8-8z', 'p')}<g class="ff">${M('M9.6 21.6C10.7 20 12 19 15 19h34c3 0 4.3 1 5.4 2.6L32 38.5z', 'p')}<path d="M9.6 21.6C10.7 20 12 19 15 19h34c3 0 4.3 1 5.4 2.6L32 38.5z" fill="url(#pd)" opacity=".35"/>${M(C(32, 35, 5.2))}${SPEC(30.2, 33.2, 1.6, 1, -30, .8)}</g>${SPEC(14, 44, 1.2, 4, 0, .5)}</g>`,
      b: [['.fb', 'transform-origin:50% 100%;transform:scaleY(0)'], ['.ff', 'transform-origin:50% 0'], ['.ev', 'transform-origin:50% 100%']],
      a: [['.ev', `@ev 1.3s ${EIO}`], ['.ff', `@ff 1.3s ${EIO}`], ['.fb', `@fb 1.3s ${EIO}`], ['.lt', `@lt 1.3s ${EIO}`]],
      k: { ev: '0%,100%{transform:none}8%{transform:scale(1.03,.95)}20%{transform:none}84%{transform:scale(1.03,.96)}92%{transform:none}',
           ff: '0%,18%{transform:scaleY(1)}30%,76%{transform:scaleY(0)}88%{transform:scaleY(1.06)}100%{transform:scaleY(1)}',
           fb: '0%,28%{transform:scaleY(0)}40%{transform:scaleY(1.08)}48%,68%{transform:scaleY(1)}78%,100%{transform:scaleY(0)}',
           lt: '0%,32%{transform:none}50%{transform:translateY(-15px)}60%{transform:translateY(-12px)}70%{transform:translateY(-13px)}80%,100%{transform:none}' },
      snd: [['.ev@8', 'paper', .1, .5], ['.lt@32', 'paper', .25, .6], ['.lt@50', 'pop', 784, .4], ['.ff@88', 'paper', .08, .5], ['.ff@88', 'tap', 1500, .35]] },

    // ---------------------------------------------------------------- rocket
    { n: 'rocket', t: 'launch startup ship deploy', cat: 'Tech', h: 18, h2: 220,
      s: `${SHADOW(32, 59, 13)}<g class="rk"><g class="fl" filter="url(#g)"><path d="M26 45h12c0 6-2.5 10.5-6 14.5-3.5-4-6-8.5-6-14.5z" style="fill:oklch(.78 .18 55)"/><path d="M28.5 45h7c0 4-1.5 7-3.5 9.5-2-2.5-3.5-5.5-3.5-9.5z" style="fill:oklch(.93 .14 90)"/></g>${M('M20 33l-7.5 9.5v7.5l7.5-4.5z')}${M('M44 33l7.5 9.5v7.5L44 45.5z')}${M('M32 5c8.3 6.3 12.5 15.6 12.5 26v15h-25V31C19.5 20.6 23.7 11.3 32 5z', 'w')}${M('M32 5c4 3 7 7 9.2 11.5H22.8C25 12 28 8 32 5z')}${M(RR(25, 44, 14, 4, 2), 'd')}${M(C(32, 28, 7.2), 'mr')}${M(C(32, 28, 5.2), 'c')}${SPEC(30, 26, 2, 1.2, -30, .9)}${SPEC(24.5, 27, 1.2, 6, 6, .5)}</g>`,
      b: [['.fl', 'transform-origin:50% 0;transform:scaleY(.55)']],
      a: [['.rk', `@go 1.5s ${EIO}`], ['.fl', `@fire 1.5s linear`], ['.sh', `@shd 1.5s ${EIO}`]],
      k: { go: '0%,100%{transform:none;opacity:1}5%{transform:translate(-.8px,.4px)}10%{transform:translate(.8px,-.4px)}15%{transform:translate(-.6px,.3px)}20%{transform:translate(.6px,0)}28%{transform:translateY(3px) scale(1.04,.95)}50%{transform:translateY(-46px) scale(.94,1.08);opacity:1}54%{transform:translateY(-62px);opacity:0}55%{transform:translateY(34px);opacity:0}80%{transform:translateY(-3px) scale(.98,1.03);opacity:1}90%{transform:translateY(1px) scale(1.02,.98)}',
           fire: '0%{transform:scaleY(.6)}8%{transform:scaleY(.9)}16%{transform:scaleY(.7)}24%{transform:scaleY(1)}30%{transform:scaleY(1.7)}50%{transform:scaleY(1.9)}54%,100%{transform:scaleY(.55)}',
           shd: '0%,100%{transform:none;opacity:1}28%{transform:scaleX(1.12)}50%{transform:scaleX(.3);opacity:.2}55%{opacity:0}80%{transform:scaleX(1.05);opacity:1}' },
      snd: [['.rk@0', 'rumble', .4, .5], ['.rk@28', 'air', .45, 300, 3500, 1], ['.rk@80', 'thud', 120, .5], ['.rk@80', 'click', .4, .7]] },

    // ---------------------------------------------------------------- settings
    { n: 'settings', t: 'gear cog preferences', cat: 'Interface', h: 280,
      s: `${SHADOW(32, 59, 17)}<g class="gr"><path d="${gear(32, 31, 26, 20, 8)} ${C(32, 31, 9)}" fill="url(#b)" stroke="url(#b)" stroke-width="3" stroke-linejoin="round" fill-rule="evenodd"/><path d="${gear(32, 31, 26, 20, 8)} ${C(32, 31, 9)}" fill="url(#s)" fill-rule="evenodd"/><path d="${gear(32, 31, 26, 20, 8)}" stroke="url(#r)" stroke-width="1" stroke-linejoin="round"/></g><g class="hb">${M(C(32, 31, 5.5), 'mr')}</g>`,
      a: [['.gr', `@turn 1.1s ${EIO}`], ['.hb', `@hub 1.1s ${EIO}`]],
      k: { turn: '0%{transform:none}14%{transform:rotate(-14deg)}66%{transform:rotate(102deg)}82%{transform:rotate(86deg)}100%{transform:rotate(90deg)}',
           hub: '0%,100%{transform:none}14%{transform:scale(1.2)}40%{transform:scale(.8)}66%{transform:scale(1.08)}' },
      snd: [['.gr@14', 'click', .35, .8], ['.gr@22', 'click', .4, .85], ['.gr@30', 'click', .38, .9], ['.gr@38', 'click', .36, .95], ['.gr@46', 'click', .34, 1], ['.gr@54', 'click', .32, 1.05], ['.gr@62', 'click', .3, 1.1], ['.gr@82', 'clink', 2400, .4]] },

    // ---------------------------------------------------------------- camera
    { n: 'camera', t: 'photo picture snapshot', cat: 'Media', h: 235, h2: 8,
      s: `${SHADOW(32, 59, 22)}<g class="cm">${M(RR(20, 12, 18, 10, 4), 'm')}<g class="bt">${M(RR(42, 13.5, 9, 6, 3), 'c')}</g>${M(RR(6, 18, 52, 36, 10), 'q')}${M('M16 18h32a10 10 0 0 1 10 10v1H6v-1a10 10 0 0 1 10-10z', 'm')}${M(C(32, 37, 14.5), 'mr')}${M(C(32, 37, 10.5))}<g class="ir">${M(C(32, 37, 6), 'd')}</g>${SPEC(28, 33, 3, 1.8, -35, .95)}${SPEC(37, 42, 1.3, 1.3, 0, .5)}${M(C(50, 23.5, 2.2), 'c')}</g><path class="fx" d="${C(32, 36, 30)}" fill="#fff"/>`,
      b: [['.fx', 'opacity:0'], ['.bt', 'transform-origin:50% 100%']],
      a: [['.cm', `@cm 1s ${EIO}`], ['.bt', `@bt 1s ${EIO}`], ['.ir', `@ir 1s ${EIO}`], ['.fx', '@fx 1s ease-out']],
      k: { cm: '0%,100%{transform:none}10%{transform:scale(.96,1.02)}30%{transform:scale(1.05,.96)}46%{transform:scale(.99,1.01)}',
           bt: '0%,100%{transform:none}10%,22%{transform:scaleY(.4)}',
           ir: '0%,100%{transform:none}22%{transform:scale(.35)}40%{transform:scale(1.08)}56%{transform:none}',
           fx: '0%,22%{opacity:0}26%{opacity:.55}55%,100%{opacity:0}' },
      snd: [['.bt@10', 'click', .6, 1], ['.ir@22', 'shutter'], ['.fx@26', 'sweep', 1568, 3136, .25, .2]] },

    // ---------------------------------------------------------------- rain cloud
    { n: 'cloud-rain', t: 'weather storm water', cat: 'Weather', h: 220,
      s: `${SHADOW(32, 59, 18)}<g class="d1">${M(DROP(21, 49, .62))}</g><g class="d2">${M(DROP(32, 51, .62))}</g><g class="d3">${M(DROP(43, 49, .62))}</g><g class="cl">${M('M19.5 41a11.5 11.5 0 0 1-1.6-22.9A15.5 15.5 0 0 1 47 17.4 12 12 0 0 1 46.5 41z', 'w')}${SPEC(22, 26, 4, 1.6, -20, .9)}</g>`,
      b: [['.d1,.d2,.d3', 'opacity:0'], ['.cl', 'transform-origin:50% 100%']],
      a: [['.cl', `@cl 1.3s ${EIO}`], ['.d1', `@dr .75s cubic-bezier(.5,0,.9,.5) .3s`], ['.d2', `@dr .75s cubic-bezier(.5,0,.9,.5) .46s`], ['.d3', `@dr .75s cubic-bezier(.5,0,.9,.5) .38s`]],
      k: { cl: '0%,100%{transform:none}12%{transform:scale(1.05,.93)}28%{transform:scale(.97,1.04)}44%{transform:scale(1.02,.98)}60%{transform:none}',
           dr: '0%{opacity:0;transform:translateY(-10px) scale(.5)}20%{opacity:1;transform:translateY(-4px) scale(1)}70%{opacity:1;transform:translateY(4px) scale(.9,1.15)}82%{opacity:.8;transform:translateY(6px) scale(1.5,.45)}100%{opacity:0;transform:translateY(6px) scale(1.8,.3)}' },
      snd: [['.cl@12', 'air', .3, 300, 700, .3], ['.d1@82', 'bubble', 1318.5, .5], ['.d3@82', 'bubble', 1046.5, .45], ['.d2@82', 'bubble', 1568, .4]] },

    // ---------------------------------------------------------------- sun
    { n: 'sun', t: 'light day bright weather theme', cat: 'Weather', h: 68,
      s: (() => {
        let rays = '';
        for (let k = 0; k < 8; k++) { const a = (k * 45 - 90) * Math.PI / 180, c = Math.cos(a), sn = Math.sin(a); rays += M(CAPS(32 + c * 18.5, 31 + sn * 18.5, 32 + c * 26, 31 + sn * 26, 2.6), 'bu'); }
        return `${SHADOW(32, 59, 12)}<path class="gw" d="${C(32, 31, 22)}" fill="url(#b)" opacity="0"/><g class="ry">${rays}</g><g class="co">${M(C(32, 31, 12.5))}${SPEC(27, 25.5, 4, 2.2, -35, .85)}</g>`;
      })(),
      a: [['.ry', `@ry 1.3s ${EIO}`], ['.co', `@co 1.3s ${EIO}`], ['.gw', `@gw 1.3s ease-out`]],
      k: { ry: '0%{transform:none}14%{transform:scale(.86)}58%{transform:rotate(58deg) scale(1.1)}78%{transform:rotate(42deg) scale(.98)}100%{transform:rotate(45deg)}',
           co: '0%,100%{transform:none}14%{transform:scale(1.12)}36%{transform:scale(.94)}54%{transform:scale(1.03)}',
           gw: '0%,10%{opacity:0;transform:scale(.6)}40%{opacity:.28;transform:scale(1.05)}100%{opacity:0;transform:scale(1.2)}' },
      snd: [['.co@14', 'sweep', 523.25, 1046.5, .4, .35], ['.ry@58', 'glass', 1568, .35, 1.6], ['.ry@78', 'glass', 2093, .25, 1.8]] },

    // ---------------------------------------------------------------- moon
    { n: 'moon', t: 'night dark sleep theme', cat: 'Weather', h: 262, h2: 85,
      s: `${SHADOW(30, 59, 14)}<g class="s1"><path d="${SPARK(50, 12, 5)}" fill="url(#c)"/></g><g class="s2"><path d="${SPARK(56, 26, 3)}" fill="url(#c)"/></g><g class="mn">${M('M36.5 7.5a23.5 23.5 0 1 0 19 33.6A19.5 19.5 0 0 1 36.5 7.5z')}${M(C(22, 40, 3.2), 'd', ' opacity=".55"')}${M(C(30, 47.5, 2), 'd', ' opacity=".5"')}${M(C(18, 29, 1.8), 'd', ' opacity=".5"')}${SPEC(19, 19, 4.5, 2, -50, .75)}</g>`,
      a: [['.mn', `@rock 1.3s ${EIO}`], ['.s1', `@tw 1s ${OUT} .2s`], ['.s2', `@tw 1s ${OUT} .4s`]],
      k: { rock: '0%,100%{transform:none}14%{transform:rotate(9deg)}46%{transform:rotate(-17deg) translateY(-2px)}70%{transform:rotate(5deg)}86%{transform:rotate(-1.5deg)}',
           tw: '0%,100%{transform:none}30%{transform:scale(0) rotate(-40deg)}60%{transform:scale(1.4) rotate(15deg)}' },
      snd: [['.mn@46', 'glass', 880, .55, 1.8], ['.s1@60', 'glass', 2637, .3, .8], ['.s2@60', 'glass', 3136, .25, .8]] },

    // ---------------------------------------------------------------- search
    { n: 'search', t: 'find magnifier look zoom', cat: 'Interface', h: 205,
      x: `<clipPath id="cp"><path d="${C(27, 27, 13.5)}"/></clipPath>`,
      s: `${SHADOW(34, 59, 16)}<g class="mg"><path d="M40 40 52 52" stroke="url(#o)" stroke-width="9" stroke-linecap="round"/><path d="M42.2 40.6 52.4 50.8" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/><path d="M37.6 37.6 41.4 41.4" stroke="url(#mx)" stroke-width="10.5" stroke-linecap="round"/><path d="${C(27, 27, 13.5)}" fill="url(#w)" opacity=".55"/><g clip-path="url(#cp)"><path class="gl" d="M8 40 26 8h6L14 40z" fill="#fff" opacity=".7"/></g><path d="${C(27, 27, 19)} ${C(27, 27, 13.5)}" fill="url(#b)" fill-rule="evenodd"/><path d="${C(27, 27, 19)} ${C(27, 27, 13.5)}" fill="url(#s)" fill-rule="evenodd"/><path d="${C(27, 27, 19)}" stroke="url(#r)"/>${SPEC(16, 16, 3.5, 1.5, -45, .85)}</g>`,
      b: [['.gl', 'transform:translateX(-24px)']],
      a: [['.mg', `@look 1.2s ${EIO}`], ['.gl', `@gl .7s ${OUT} .3s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { look: '0%,100%{transform:none}12%{transform:translate(-2px,2px) rotate(-7deg) scale(.97)}36%{transform:translate(7px,-5px) rotate(9deg) scale(1.05)}58%{transform:translate(-4px,3px) rotate(-5deg)}78%{transform:translate(1.5px,-1px) rotate(2deg)}',
           gl: '0%{transform:translateX(-24px)}100%{transform:translateX(30px)}',
           shd: '0%,100%{transform:none}36%{transform:translateX(6px) scaleX(.9)}58%{transform:translateX(-3px)}' },
      snd: [['.mg@12', 'air', .3, 500, 1800, .35], ['.gl@50', 'glass', 2349, .35, .6], ['.mg@58', 'wood', 900, .4]] },

    // ---------------------------------------------------------------- download
    { n: 'download', t: 'save arrow export get', cat: 'Interface', h: 258,
      s: `${SHADOW(32, 59, 22)}<g class="ar">${M(RR(27.5, 5, 9, 26, 4.5))}${M('M16.8 25.8a3.2 3.2 0 0 1 4.5 0L32 36.5l10.7-10.7a3.2 3.2 0 0 1 4.5 4.5L34.3 43.2a3.2 3.2 0 0 1-4.6 0L16.8 30.3a3.2 3.2 0 0 1 0-4.5z')}${SPEC(30, 11, 1.1, 4, 0, .8)}</g><g class="tr">${M('M8 41a3 3 0 0 1 6 0v5.5a3.5 3.5 0 0 0 3.5 3.5h29a3.5 3.5 0 0 0 3.5-3.5V41a3 3 0 0 1 6 0v6a10 10 0 0 1-10 10H18A10 10 0 0 1 8 47z', 'w')}</g>`,
      b: [['.tr', 'transform-origin:50% 100%']],
      a: [['.ar', `@dl 1.1s ${EIO}`], ['.tr', `@tr 1.1s ${EIO}`]],
      k: { dl: '0%,100%{transform:none;opacity:1}12%{transform:translateY(-5px) scale(.96,1.05)}34%{transform:translateY(12px) scale(.9,1.14);opacity:1}42%{transform:translateY(16px) scale(.9,1.1);opacity:0}43%{transform:translateY(-24px);opacity:0}70%{transform:translateY(2px) scale(1.04,.95);opacity:1}84%{transform:translateY(-1px)}',
           tr: '0%,34%,100%{transform:none}42%{transform:scale(1.08,.8)}56%{transform:scale(.97,1.06)}70%{transform:scale(1.02,.97)}' },
      snd: [['.ar@12', 'sweep', 1568, 784, .45, .25], ['.tr@42', 'thud', 120, .7], ['.tr@42', 'pop', 523.25, .45], ['.ar@70', 'click', .4, 1.1]] },

    // ---------------------------------------------------------------- chat
    { n: 'chat', t: 'message comment bubble typing', cat: 'Communication', h: 290,
      s: `${SHADOW(30, 59, 18)}<g class="bb">${M('M15 9h34a9 9 0 0 1 9 9v19a9 9 0 0 1-9 9H29.5l-10 8.4c-1.3 1.1-3.3.2-3.3-1.5V46H15a9 9 0 0 1-9-9V18a9 9 0 0 1 9-9z')}${SPEC(14, 17, 4, 1.6, -30, .8)}<g class="t1">${M(C(22, 27.5, 3.8), 'w')}</g><g class="t2">${M(C(32, 27.5, 3.8), 'w')}</g><g class="t3">${M(C(42, 27.5, 3.8), 'w')}</g></g>`,
      b: [['.bb', 'transform-origin:20% 100%']],
      a: [['.bb', `@bb 1.2s ${EIO}`], ['.t1', `@hop .5s ${EIO} .25s`], ['.t2', `@hop .5s ${EIO} .37s`], ['.t3', `@hop .5s ${EIO} .49s`]],
      k: { bb: '0%,100%{transform:none}10%{transform:scale(.9,.94)}28%{transform:scale(1.07)}44%{transform:scale(.98)}60%{transform:none}',
           hop: '0%,100%{transform:none}35%{transform:translateY(-6px) scale(.9,1.1)}60%{transform:translateY(0) scale(1.15,.88)}80%{transform:scale(.98,1.02)}' },
      snd: [['.bb@28', 'pop', 523.25, .6], ['.t1@35', 'tap', 2600, .4], ['.t2@35', 'tap', 2900, .4], ['.t3@35', 'tap', 3200, .4]] },

    // ---------------------------------------------------------------- flame
    { n: 'flame', t: 'fire hot trending streak', cat: 'Social', h: 38, h2: 80,
      s: `${SHADOW(32, 59, 13)}<g filter="url(#g)"><g class="fo"><path d="M32 58c-11.6 0-18.5-7.5-18.5-17.5 0-9.5 6.4-14.6 9.6-22.7 1.3 5 4.2 8 7.4 9.2C30.2 18.6 33.4 10 39.6 4c1.3 9.6 14.9 17.8 14.9 36.4C54.5 50.6 45 58 32 58z" fill="url(#b)"/></g><g class="b1"><path d="${C(26, 12, 2.4)}" fill="url(#b)"/></g><g class="b2"><path d="${C(44, 14, 2)}" fill="url(#b)"/></g></g><g class="fo"><path d="M32 58c-11.6 0-18.5-7.5-18.5-17.5 0-9.5 6.4-14.6 9.6-22.7 1.3 5 4.2 8 7.4 9.2C30.2 18.6 33.4 10 39.6 4c1.3 9.6 14.9 17.8 14.9 36.4C54.5 50.6 45 58 32 58z" fill="url(#s)"/></g><g class="fi">${M('M32.5 58c-6 0-10-3.8-10-9 0-5.3 4.2-7.8 6.4-12.6 1.1 3 3.1 4.5 5.1 5 1.2-3.3 2.5-5.4 4.6-7.6 2.2 4.5 3.9 8.7 3.9 15.2 0 5.3-4.2 9-10 9z', 'c')}${SPEC(28, 50, 1.4, 3, 10, .7)}</g>`,
      b: [['.fo,.fi', 'transform-origin:50% 100%'], ['.b1,.b2', 'opacity:0']],
      a: [['.fo', `@fo .55s ${EIO} 2`], ['.fi', `@fi .5s ${EIO} 2`], ['.b1', `@em .9s ${OUT} .1s`], ['.b2', `@em .9s ${OUT} .4s`]],
      k: { fo: '0%,100%{transform:none}25%{transform:scale(.95,1.09) skewX(-4deg)}50%{transform:scale(1.05,.94) skewX(3deg)}75%{transform:scale(.98,1.05) skewX(-1.5deg)}',
           fi: '0%,100%{transform:none}30%{transform:scale(.9,1.16) skewX(5deg)}60%{transform:scale(1.08,.9) skewX(-3deg)}',
           em: '0%{opacity:0;transform:translateY(22px) scale(.5)}30%{opacity:1}100%{opacity:0;transform:translateY(-6px) scale(1)}' },
      snd: [['.fo@0', 'flame', .9, .6], ['.fo@10', 'crackle', .8]] },

    // ---------------------------------------------------------------- gift
    { n: 'gift', t: 'present reward surprise birthday', cat: 'Social', h: 345, h2: 75,
      s: `${SHADOW(32, 59, 20)}<g class="s1"><path d="${SPARK(14, 12, 4)}" fill="url(#c)"/></g><g class="s2"><path d="${SPARK(52, 10, 4.5)}" fill="url(#c)"/></g><g class="s3"><path d="${SPARK(32, 4, 3)}" fill="url(#c)"/></g><g class="bx">${M(RR(10, 31, 44, 26, 6))}${M(RR(28, 31, 8, 26, 0), 'c')}${SPEC(16, 37, 1.3, 4, 0, .6)}</g><g class="ld">${M('M32 21.5c-2.5-7.5-12.5-12.5-14.6-6.5-1.4 4.1 6 7.1 14.6 6.5z', 'c')}${M('M32 21.5c2.5-7.5 12.5-12.5 14.6-6.5 1.4 4.1-6 7.1-14.6 6.5z', 'c')}${M(RR(7, 21, 50, 12, 6))}${M(RR(28, 21, 8, 12, 0), 'c')}${SPEC(14, 25, 4, 1.3, 0, .8)}</g>`,
      b: [['.bx', 'transform-origin:50% 100%'], ['.ld', 'transform-origin:50% 100%'], ['.s1,.s2,.s3', 'opacity:0']],
      a: [['.bx', `@bx 1.1s ${EIO}`], ['.ld', `@ld 1.1s ${EIO}`], ['.s1', `@sp .7s ${OUT} .3s`], ['.s2', `@sp .7s ${OUT} .38s`], ['.s3', `@sp .7s ${OUT} .46s`]],
      k: { bx: '0%,100%{transform:none}14%{transform:scale(1.07,.88)}32%{transform:scale(.96,1.05)}48%{transform:none}',
           ld: '0%,100%{transform:none}14%{transform:translateY(3px)}32%{transform:translateY(-13px) rotate(-9deg)}50%{transform:translateY(-11px) rotate(7deg)}70%{transform:translateY(0) rotate(-1deg)}82%{transform:translateY(-1.5px)}',
           sp: '0%{opacity:0;transform:translateY(14px) scale(0)}40%{opacity:1;transform:translateY(0) scale(1.3) rotate(20deg)}100%{opacity:0;transform:translateY(-4px) scale(.5) rotate(60deg)}' },
      snd: [['.bx@14', 'thud', 140, .5], ['.ld@32', 'pop', 660, .7], ['.s1@40', 'glass', 2093, .35, 1], ['.s2@40', 'glass', 2637, .3, 1]] },

    // ---------------------------------------------------------------- battery
    { n: 'battery', t: 'charge power energy charging', cat: 'Tech', h: 145,
      x: `<clipPath id="cp"><path d="${RR(10.5, 22.5, 39, 19, 5)}"/></clipPath>`,
      s: `${SHADOW(30, 52, 24)}${M(RR(56, 26.5, 5, 11, 2.5), 'w')}${M(RR(5, 17, 50, 30, 10), 'w')}<path d="${RR(10.5, 22.5, 39, 19, 5)}" style="fill:oklch(.9 .02 var(--h))"/><g clip-path="url(#cp)"><g class="lq"><path d="M-30 30q5-3 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0V60H-30z" fill="url(#bu)"/><path d="M-30 30q5-3 10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0t10 0" stroke="#fff" stroke-opacity=".7" stroke-width="1.2"/></g></g><g class="bo"><path d="M33 23.5l-9.5 10.5h6.8L28 41l9.5-10.6h-6.8z" fill="#fff" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></g>${SPEC(13, 21, 5, 1.3, 0, .8)}`,
      b: [['.lq', 'transform:translate(0,9px)'], ['.bo', 'transform-origin:50% 50%']],
      a: [['.lq', `@fill 1.5s ${EIO}`], ['.bo', `@bo 1.5s ${EIO}`]],
      k: { fill: '0%{transform:translate(0,9px)}100%{transform:translate(20px,-8px)}',
           bo: '0%,100%{transform:none}20%{transform:scale(.8)}45%{transform:scale(1.22) rotate(-6deg)}62%{transform:scale(.95)}80%{transform:scale(1.03)}' },
      snd: [['.lq@12', 'bubble', 523.25, .45], ['.lq@30', 'bubble', 659.25, .45], ['.bo@45', 'beep', 1568, .7, .07], ['.lq@60', 'bubble', 783.99, .45], ['.lq@80', 'beep', 2093, .6, .12]] },

    // ---------------------------------------------------------------- music
    { n: 'music', t: 'note song audio sound play', cat: 'Media', h: 300,
      s: `${SHADOW(32, 59, 18)}<g class="mu"><path d="M24.5 16 53 9.5v8L24.5 24z" fill="url(#bu)"/><g class="n1">${M(RR(22, 14, 5, 34, 2.5))}<g>${M('M21.5 52.5c-4.6 1.6-9-.2-9.7-3.9-.8-3.7 2.4-7.6 7-8.9 4.6-1.3 8.6.6 9.2 4.1.6 3.6-2 7.1-6.5 8.7z')}</g>${SPEC(16, 45.5, 2.6, 1.3, -25, .85)}</g><g class="n2">${M(RR(50.5, 8, 5, 34, 2.5))}<g>${M('M50 46.5c-4.6 1.6-9-.2-9.7-3.9-.8-3.7 2.4-7.6 7-8.9 4.6-1.3 8.6.6 9.2 4.1.6 3.6-2 7.1-6.5 8.7z')}</g>${SPEC(44.5, 39.5, 2.6, 1.3, -25, .85)}</g><path d="M24.5 16 53 9.5v8L24.5 24z" fill="url(#s)"/></g>`,
      b: [['.n1,.n2', 'transform-origin:50% 100%'], ['.mu', 'transform-origin:50% 100%']],
      a: [['.mu', `@sway 1.2s ${EIO}`], ['.n1', `@bop .5s ${EIO} .15s`], ['.n2', `@bop .5s ${EIO} .35s`]],
      k: { sway: '0%,100%{transform:none}25%{transform:rotate(-7deg)}55%{transform:rotate(6deg)}80%{transform:rotate(-2deg)}',
           bop: '0%,100%{transform:none}30%{transform:translateY(-6px) scale(.96,1.05)}60%{transform:translateY(0) scale(1.06,.93)}80%{transform:scale(.99,1.01)}' },
      snd: [['.n1@60', 'pluck', 523.25, .7, 1.2], ['.n2@60', 'pluck', 659.25, .6, 1.2], ['.mu@80', 'pluck', 783.99, .6, 1.4]] },

    // ---------------------------------------------------------------- home
    { n: 'home', t: 'house main start building', cat: 'Interface', h: 28, h2: 85,
      s: `${SHADOW(32, 59, 22)}<g class="wl">${M(RR(14, 28, 36, 28, 5), 'p')}${M(RR(27, 40, 10, 16, 3), 'o')}${M(C(34.6, 48.5, .9), 'mr')}<g class="wn"><path d="${RR(17, 36, 7, 7, 2)}" fill="url(#c)"/></g><path d="${RR(40, 36, 7, 7, 2)}" style="fill:oklch(.82 .04 var(--h))"/></g><g class="rf">${M(RR(40, 11, 6.5, 13, 2), 'd')}${M('M8.4 30.2 29.4 11.4a4 4 0 0 1 5.2 0l21 18.8c2.1 1.9.8 5.3-2 5.3H10.4c-2.8 0-4.1-3.4-2-5.3z')}${SPEC(22, 22, 6, 1.4, -42, .75)}</g>`,
      b: [['.wl', 'transform-origin:50% 100%'], ['.wn', 'opacity:.25']],
      a: [['.rf', `@rf 1.1s ${EIO}`], ['.wl', `@wl 1.1s ${EIO}`], ['.wn', '@wn .5s ease-out .55s']],
      k: { rf: '0%,100%{transform:none}12%{transform:translateY(1px)}30%{transform:translateY(-10px) rotate(-4deg)}48%{transform:translateY(1px) scale(1.04,.94)}62%{transform:translateY(-1.5px) rotate(1deg)}78%{transform:none}',
           wl: '0%,44%,100%{transform:none}50%{transform:scale(1.05,.93)}64%{transform:scale(.99,1.02)}',
           wn: '0%{opacity:.25}40%{opacity:1;filter:brightness(1.3)}100%{opacity:1}' },
      snd: [['.rf@30', 'air', .2, 600, 1500, .2], ['.rf@48', 'thud', 120, .7], ['.rf@48', 'wood', 500, .45], ['.wn@40', 'click', .5, 1]] },

    // ---------------------------------------------------------------- pin
    { n: 'map-pin', t: 'location place address marker', cat: 'Interface', h: 18,
      s: `${SHADOW(32, 59, 12)}<g class="pn">${M('M32 5.5a18.5 18.5 0 0 0-18.5 18.5c0 13.3 15.4 28 17.2 29.6.7.6 1.9.6 2.6 0C35.1 52 50.5 37.3 50.5 24A18.5 18.5 0 0 0 32 5.5z')}${M(C(32, 24, 7.5), 'w')}${SPEC(22, 15, 4.5, 2, -45, .8)}</g>`,
      b: [['.pn', 'transform-origin:50% 100%']],
      a: [['.pn', `@pin 1.1s ${EIO}`], ['.sh', `@shd 1.1s ${EIO}`]],
      k: { pin: '0%,100%{transform:none}12%{transform:scale(1.06,.9)}34%{transform:translateY(-15px) scale(.94,1.07)}52%{transform:translateY(0) scale(1.14,.86)}66%{transform:translateY(-4px) scale(.97,1.04)}80%{transform:translateY(0) scale(1.03,.97)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:scaleX(1.1)}34%{transform:scaleX(.55);opacity:.5}52%{transform:scaleX(1.2);opacity:1}66%{transform:scaleX(.85)}' },
      snd: [['.pn@12', 'air', .25, 400, 1400, .3], ['.pn@52', 'thud', 100, .8], ['.pn@52', 'pop', 523.25, .45], ['.pn@80', 'tap', 1200, .25]] },

    // ---------------------------------------------------------------- loader
    { n: 'loader', t: 'loading spinner wait liquid progress', cat: 'Interface', h: 280,
      s: `<g filter="url(#g)"><g class="o1"><path d="${C(32, 13, 7.5)}" fill="url(#bu)"/></g><g class="o2"><path d="${C(48.5, 41.5, 7.5)}" fill="url(#bu)"/></g><g class="o3"><path d="${C(15.5, 41.5, 7.5)}" fill="url(#bu)"/></g><g class="oc"><path d="${C(32, 32, 9)}" fill="url(#bu)"/></g></g><g class="oc"><path d="${C(32, 32, 9)}" fill="url(#s)"/></g>`,
      b: [['.o1,.o2,.o3', 'transform-box:view-box;transform-origin:32px 32px']],
      a: [['.o1', `@orb 1.4s ${EIO}`], ['.o2', `@orb 1.4s ${EIO}`], ['.o3', `@orb 1.4s ${EIO}`], ['.oc', `@oc 1.4s ${EIO}`]],
      k: { orb: '0%{transform:none}45%{transform:rotate(180deg) scale(.5)}100%{transform:rotate(360deg)}',
           oc: '0%,100%{transform:none}45%{transform:scale(1.35)}70%{transform:scale(.92)}' },
      snd: [['.oc@0', 'bubble', 659.25, .35], ['.oc@45', 'bubble', 523.25, .5], ['.oc@70', 'bubble', 1046.5, .4], ['.oc@100', 'bubble', 1318.5, .3]] },

    // ---------------------------------------------------------------- bolt
    { n: 'bolt', t: 'zap flash lightning power fast', cat: 'Tech', h: 85,
      s: `${SHADOW(30, 59, 13)}<path class="gw" d="${C(32, 31, 24)}" fill="url(#b)" opacity="0"/><g class="bo">${M('M37 4.5 13.3 35.3c-1 1.3 0 3.2 1.6 3.2H28l-4.2 20c-.3 1.6 1.7 2.5 2.7 1.2L50.7 28.6c1-1.3 0-3.2-1.6-3.2H36l3.6-19.6c.3-1.6-1.8-2.5-2.6-1.3z')}${SPEC(26, 23, 1.2, 7, 38, .8)}</g><g class="z1"><path d="M10 12l4 3-2 2 4 3" stroke="url(#d)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g><g class="z2"><path d="M54 40l-4 2 2 2-4 3" stroke="url(#d)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      b: [['.z1,.z2', 'opacity:0']],
      a: [['.bo', `@bo .9s ${EIO}`], ['.gw', '@gw .9s linear'], ['.z1', '@z .5s linear .12s'], ['.z2', '@z .5s linear .2s']],
      k: { bo: '0%,100%{transform:none}10%{transform:scale(.88)}22%{transform:scale(1.16) rotate(-5deg)}34%{transform:scale(.95) rotate(2deg)}48%{transform:scale(1.04)}62%{transform:none}',
           gw: '0%,100%{opacity:0}14%{opacity:.4}20%{opacity:.05}28%{opacity:.35}40%{opacity:0}',
           z: '0%,100%{opacity:0}10%,30%{opacity:1}20%,45%{opacity:.1}55%{opacity:1}' },
      snd: [['.bo@10', 'tap', 2800, .3], ['.bo@22', 'zap', 1]] },

    // ---------------------------------------------------------------- user
    { n: 'user', t: 'profile person account avatar hello', cat: 'Social', h: 215,
      s: `${SHADOW(32, 60, 20)}<g class="bdy">${M('M10 55.5C10 44 19.8 36.5 32 36.5S54 44 54 55.5a2.5 2.5 0 0 1-2.5 2.5h-39A2.5 2.5 0 0 1 10 55.5z')}</g><g class="hd">${M(C(32, 19, 12), 'w')}${SPEC(26, 13.5, 3.8, 2, -40, .95)}</g>`,
      b: [['.hd', 'transform-origin:50% 100%'], ['.bdy', 'transform-origin:50% 100%']],
      a: [['.hd', `@hd 1.1s ${EIO}`], ['.bdy', `@bdy 1.1s ${EIO}`]],
      k: { hd: '0%,100%{transform:none}12%{transform:translateY(1.5px)}30%{transform:translateY(-5px) rotate(-10deg)}50%{transform:translateY(-3px) rotate(9deg)}68%{transform:translateY(0) rotate(-4deg)}84%{transform:rotate(1deg)}',
           bdy: '0%,100%{transform:none}12%{transform:scale(1.04,.94)}30%{transform:scale(.98,1.03)}48%{transform:none}' },
      snd: [['.hd@30', 'pop', 523.25, .5], ['.hd@50', 'pop', 783.99, .45]] },
  ];

  // ---------- builders ----------
  const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  const pascal = (s) => s.replace(/(^|-)(\w)/g, (_, a, c) => c.toUpperCase());

  function css(ic, root, speed = 1, hover = true) {
    // every part of a comma list gets the icon's own prefix (otherwise '.a,.b' leaks '.b' to the whole page)
    const parts = (s) => s.split(',').map((x) => x.trim()).filter(Boolean);
    const on = (s) => parts(s).flatMap((p) => [...(hover ? [`.${root}:hover ${p}`] : []), `.${root}.ki-on ${p}`]).join(',');
    const base = (s) => parts(s).map((p) => `.${root} ${p}`).join(',');
    const sc = (d) => d.replace(/(\d*\.?\d+)s\b/g, (_, n) => Math.round((n * 1000) / speed) + 'ms');
    const used = new Set();
    let o = `.${root}{overflow:visible}.${root} *{transform-box:fill-box;transform-origin:center}.${root} [transform]{transform-box:view-box;transform-origin:0 0}`;
    for (const [s, d] of ic.b || []) o += `${base(s)}{${d}}`;
    for (const [s, d] of ic.a) {
      d.replace(/@([\w-]+)/g, (_, n) => used.add(n));
      o += `${on(s)}{animation:${sc(d).replace(/@([\w-]+)/g, `${root}-$1`)};animation-fill-mode:both}`;
    }
    for (const n of used) o += `@keyframes ${root}-${n}{${ic.k[n]}}`;
    o += `@media (prefers-reduced-motion:reduce){.${root} *{animation:none!important}}`;
    return o;
  }

  // ids inside an icon get a suffix so many copies can live on one page
  const scope = (m, u) => m.replace(/url\(#(\w+)\)/g, `url(#$1${u})`).replace(/\sid="(\w+)"/g, ` id="$1${u}"`);
  // only ship the materials an icon actually uses (fewer gradients = faster paint)
  const DEF_PARTS = [...DEFS.matchAll(/<(radialGradient|linearGradient|filter|clipPath)\b[^>]*\bid="(\w+)"[\s\S]*?<\/\1>/g)].map((m) => [m[2], m[0]]);
  const usedDefs = new Map();
  const inner = (ic) => {
    let d = usedDefs.get(ic);
    if (d == null) {
      const body = ic.s + (ic.x || '');
      d = DEF_PARTS.filter(([id]) => body.includes(`url(#${id})`)).map((p) => p[1]).join('');
      usedDefs.set(ic, d);
    }
    return '<defs>' + d + (ic.x || '') + '</defs>' + ic.s;
  };
  const rootStyle = (ic) => `--h:${ic.h};--h2:${ic.h2 ?? ic.h}`;

  let uidN = 0;
  function svg(ic, { size = 48, style = false, speed = 1, cls = '' } = {}) {
    const r = 'ki-' + ic.n, u = '-' + (uidN++).toString(36);
    return `<svg xmlns="http://www.w3.org/2000/svg" class="${r}${cls ? ' ' + cls : ''}" width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" style="${rootStyle(ic)}" aria-hidden="true">${style ? `<style>${css(ic, r, speed)}</style>` : ''}${scope(inner(ic), u)}</svg>`;
  }

  // pretty-print markup one element per line for exports
  const pretty = (m, ind) => m.replace(/\n/g, '').replace(/></g, '>\n<').split('\n').map((l) => ind + l).join('\n');

  function toJSX(m) {
    return m
      .replace(/\sstyle="([^"]*)"/g, (_, s) => ' style={{ ' + s.split(';').filter(Boolean).map((p) => { const i = p.indexOf(':'); const k = p.slice(0, i).trim(); return `${k.startsWith('--') ? `"${k}"` : camel(k)}: "${p.slice(i + 1).trim()}"`; }).join(', ') + ' }}')
      .replace(/\bclass=/g, 'className=')
      .replace(/\s([a-z]+(?:-[a-z]+)+)=/g, (_, a) => ' ' + camel(a) + '=')
      .replace(/="([^"]*?)__U__([^"]*)"/g, '={`$1${uid}$2`}');
  }

  function code(ic, tab, { speed = 1, size = 48 } = {}) {
    const r = 'ki-' + ic.n, c = css(ic, r, speed);
    if (tab === 'svg') return `<svg xmlns="http://www.w3.org/2000/svg" class="${r}" width="${size}" height="${size}" viewBox="0 0 64 64" fill="none" style="${rootStyle(ic)}">\n<style>${c}</style>\n${pretty(scope(inner(ic), '-ki'), '')}\n</svg>`;
    const nm = pascal(ic.n) + 'Icon';
    return `import { useId, type SVGProps } from "react";

// ${ic.n} — IconsRoom v2 (MIT). Plays on hover; add the class "ki-on" to play it from code.
// \`hue\` recolours the glass (0–360).
export function ${nm}({ size = ${size}, hue = ${ic.h}, className = "", style, ...props }: SVGProps<SVGSVGElement> & { size?: number; hue?: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={\`${r} \${className}\`}
      style={{ "--h": hue, "--h2": ${ic.h2 != null && ic.h2 !== ic.h ? ic.h2 : 'hue'}, ...style } as React.CSSProperties}
      aria-hidden="true"
      {...props}
    >
      <style>{\`${c}\`}</style>
${toJSX(pretty(scope(inner(ic), '__U__'), '      '))}
    </svg>
  );
}
`;
  }

  // When does each sound fire? '.sel@pct' = that part's delay + pct of its duration.
  function events(ic) {
    const at = {};
    for (const [sel, d] of ic.a) {
      const t = [...d.matchAll(/(\d*\.?\d+)s\b/g)].map((m) => +m[1] * 1000);
      at[sel] = { dur: t[0] || 0, delay: t[1] || 0 };
    }
    return (ic.snd || []).map(([a, fn, ...args]) => {
      let ms = a;
      if (typeof a === 'string') { const [sel, pct] = a.split('@'); const x = at[sel]; if (!x) throw new Error(ic.n + ': no animation for ' + sel); ms = x.delay + x.dur * (+pct / 100); }
      return [ms, fn, args];
    }).sort((p, q) => p[0] - q[0]);
  }

  // packs register more icons with KI.add([...]); helpers are shared through KI.h
  function add(list) {
    for (const ic of list) {
      if (ICONS.some((x) => x.n === ic.n)) { console.warn('IconsRoom: duplicate icon', ic.n); continue; }
      ICONS.push(ic);
    }
  }
  const h = { f, C, RR, DROP, SPARK, CAPS, M, SPEC, SHADOW, star, gear, EIO, OUT };

  // Parts in the larger packs compile to the same SVG and CSS as the original set.
  const group = (name, art) => `<g class="${name}">${art}</g>`;
  const rect = (x, y, w, height, radius, material) => M(RR(x, y, w, height, radius), material);
  const disk = (x, y, radius, material) => M(C(x, y, radius), material);
  const rod = (x1, y1, x2, y2, r, material) => M(CAPS(x1, y1, x2, y2, r), material);
  const ink = (d, width, color = '#3b4556') =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const tube = (d, width) => ink(d, width + 1.5, 'url(#du)') + ink(d, width, 'url(#bu)');
  const shift = (x, y) => `translate(${f(x)}px,${f(y)}px)`;
  const rotate = (angle) => `rotate(${f(angle)}deg)`;
  const scale = (x, y = x) => `scale(${f(x)},${f(y)})`;

  function track(part, poses, pivot) {
    const frames = Object.entries(poses).map(([at, transform]) => `${at}%{transform:${transform}}`).join('');
    return { part, pivot, frames: '0%,100%{transform:none}' + frames };
  }
  function slide(part, x, y, pivot) {
    return track(part, { 12: shift(-x * .16, -y * .16), 38: shift(x, y),
      58: shift(x * .84, y * .84), 78: shift(-x * .09, -y * .09) }, pivot);
  }
  function tilt(part, angle, pivot) {
    return track(part, { 12: rotate(-angle * .15), 36: rotate(angle), 54: rotate(angle * .68),
      74: rotate(-angle * .12), 88: rotate(angle * .04) }, pivot);
  }
  function pulse(part, size) {
    return track(part, { 12: scale(.92), 34: scale(size), 52: scale(.96), 72: scale(1.03) });
  }
  function illustration({ n, t, cat, h, h2, art, motion, snd, duration = 1.1, shadow = 18 }) {
    const a = [], b = [], k = {};
    for (const { part, frames, pivot } of motion) {
      a.push(['.' + part, `@${part} ${duration}s ${EIO}`]);
      if (pivot) b.push(['.' + part, `transform-box:view-box;transform-origin:${pivot[0]}px ${pivot[1]}px`]);
      k[part] = frames;
    }
    return { n, t, cat, h, h2, s: SHADOW(32, 59, shadow) + art, a, b, k, snd };
  }
  Object.assign(h, { group, rect, disk, rod, ink, tube, shift, rotate, scale, track, slide, tilt, pulse, illustration });

  global.KI = { ICONS, css, svg, code, pascal, events, add, h };
})(window);
