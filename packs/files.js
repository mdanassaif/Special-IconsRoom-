/* IconsRoom v2 — Files & Communication pack. Original 3D objects drawn for this project. */
(() => {
  const { C, RR, M, SPEC, SHADOW, EIO, OUT, f } = KI.h;

  // ---------- local geometry helpers ----------
  const E = (cx, cy, rx, ry) => `M${f(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${f(2 * rx)} 0a${rx} ${ry} 0 1 0 ${f(-2 * rx)} 0Z`;
  const poly = (pts) => 'M' + pts.map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z';
  // rotate a list of points about (cx, cy) by deg (baked geometry, no transform attribute)
  const rot = (pts, cx, cy, deg) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
  };
  const rect = (cx, cy, w, h) => [[cx - w / 2, cy - h / 2], [cx + w / 2, cy - h / 2], [cx + w / 2, cy + h / 2], [cx - w / 2, cy + h / 2]];
  const line = (d, col, w = 2, extra = '') => `<path d="${d}" style="stroke:${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;

  // ---------- pencil: drawn along its own axis, then baked to 45° ----------
  const PT = [12, 49], PU = [Math.SQRT1_2, -Math.SQRT1_2], PN = [Math.SQRT1_2, Math.SQRT1_2];
  const pp = (s, t) => [PT[0] + s * PU[0] + t * PN[0], PT[1] + s * PU[1] + t * PN[1]];
  const pq = (list) => poly(list.map(([s, t]) => pp(s, t)));
  const pencil = (() => {
    const shade = pq([[11, -5.5], [36, -5.5], [36, 5.5], [11, 5.5]]).replace(/(\d+\.?\d*) (\d+\.?\d*)/g, (_, x, y) => `${f(+x + 1.6)} ${f(+y + 2.2)}`);
    const wood = pq([[0.2, 0], [11, -5.5], [11, 5.5]]);
    const lead = pq([[0, 0], [4, -2], [4, 2]]);
    const body = pq([[10.6, -5.5], [36, -5.5], [36, 5.5], [10.6, 5.5]]);
    const dark = pq([[10.6, 1.9], [36, 1.9], [36, 5.5], [10.6, 5.5]]);
    const hi = pq([[12, -4.4], [35, -4.4], [35, -2.8], [12, -2.8]]);
    const fer = pq([[35.6, -5.9], [41, -5.9], [41, 5.9], [35.6, 5.9]]);
    const r1 = `M${pp(37.4, -5.9).map(f).join(' ')}L${pp(37.4, 5.9).map(f).join(' ')}M${pp(39.2, -5.9).map(f).join(' ')}L${pp(39.2, 5.9).map(f).join(' ')}`;
    const eras = pq([[40.8, -5.5], [44.6, -5.5], [46.4, -3.6], [46.4, 3.6], [44.6, 5.5], [40.8, 5.5]]);
    const sp = pp(22, -3.6);
    return `<path d="${shade}" fill="#000" opacity=".13"/>${M(wood, 'o')}${M(lead, 'q')}${M(body)}<path d="${dark}" fill="url(#d)" opacity=".75"/><path d="${hi}" fill="#fff" opacity=".5"/>${M(fer, 'm')}<path d="${r1}" stroke="#000" stroke-opacity=".28" stroke-width=".8"/>${M(eras, 'c')}${SPEC(sp[0], sp[1], 6, 1, -45, .85)}`;
  })();

  // ---------- paperclip wire ----------
  const CLIP = (ox = 0, oy = 0) => `M${29 + ox} ${32 + oy}V${15 + oy}a3.5 3.5 0 0 1 7 0v24a5.5 5.5 0 0 1-11 0V${11 + oy}a7.5 7.5 0 0 1 15 0v17`;

  // ---------- phone dial holes ----------
  const dialHoles = Array.from({ length: 8 }, (_, k) => {
    const a = (-150 + k * 34) * Math.PI / 180;
    return C(f(32 + Math.cos(a) * 4.7), f(44 + Math.sin(a) * 4.7), 1.15);
  }).join('');

  // ---------- megaphone sound rings ----------
  const ring = (R) => {
    const a = 40 * Math.PI / 180, x = f(42 + R * Math.cos(a)), y1 = f(30 - R * Math.sin(a)), y2 = f(30 + R * Math.sin(a));
    return `M${x} ${y1}A${R} ${R} 0 0 1 ${x} ${y2}`;
  };

  // ---------- notebook spiral ----------
  const coils = [13, 19.5, 26, 32.5, 39, 45.5, 52].map((y) =>
    `<path d="${C(20, y, 1.25)}" fill="#26272c"/><path d="M20 ${y}c-4.6 0-7.2-.7-7.2-2.3s2.6-2.4 7.2-2.4" stroke="url(#mx)" stroke-width="2.1" stroke-linecap="round"/>`).join('');

  const ink = (h = 'var(--h)') => `oklch(.62 .17 ${h})`;
  const rule = '#cfc7b6';

  KI.add([
    // ---------------------------------------------------------------- folder
    { n: 'folder', t: 'directory files open documents project', cat: 'Files', h: 68,
      s: `${SHADOW(32, 59, 21)}<g class="fd">${M('M8 18a5 5 0 0 1 5-5h11.5c1.6 0 3 .8 3.9 2l2.2 3H51a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H13a5 5 0 0 1-5-5z', 'd')}<g class="pp">${M(poly(rot(rect(29, 31, 32, 28), 29, 31, -4)), 'pd')}${M(poly(rot(rect(34, 30, 30, 28), 34, 30, 3)), 'p')}${line(poly(rot([[24, 21], [41, 21]], 34, 30, 3)).slice(0, -1), ink(), 2.2)}${line(poly(rot([[24, 26], [44, 26]], 34, 30, 3)).slice(0, -1), rule, 1.6)}${line(poly(rot([[24, 30], [40, 30]], 34, 30, 3)).slice(0, -1), rule, 1.6)}</g><g class="fr">${M('M7 28a4 4 0 0 1 4-4h42a4 4 0 0 1 4 4l-1.6 23a5 5 0 0 1-5 4.6H13.6a5 5 0 0 1-5-4.6z')}${SPEC(15, 29, 5, 1.4, -6, .75)}${SPEC(12.5, 38, 1, 4, 4, .45)}</g></g>`,
      b: [['.fr', 'transform-origin:50% 100%'], ['.fd', 'transform-origin:50% 100%']],
      a: [['.fd', `@fd 1.2s ${EIO}`], ['.fr', `@fr 1.2s ${EIO}`], ['.pp', `@pp 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { fd: '0%,100%{transform:none}10%{transform:scale(1.04,.94)}24%{transform:scale(.98,1.03)}38%{transform:none}76%{transform:scale(1.04,.95)}88%{transform:scale(.99,1.01)}',
           fr: '0%,100%{transform:none}10%{transform:scaleY(1.02)}30%{transform:scale(1.06,.52)}42%{transform:scale(1.05,.6)}54%,60%{transform:scale(1.05,.56)}74%{transform:scaleY(1.05)}86%{transform:scaleY(.98)}',
           pp: '0%,100%{transform:none}12%{transform:translateY(1.5px)}34%{transform:translateY(-9px) rotate(-3deg)}46%{transform:translateY(-6px) rotate(1.5deg)}58%{transform:translateY(-7px) rotate(-.5deg)}74%{transform:none}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.06)}76%{transform:scaleX(1.06)}' },
      snd: [['.fr@10', 'tap', 1800, .3], ['.pp@34', 'paper', .22, .4], ['.fr@74', 'wood', 600, .65], ['.fr@74', 'thud', 150, .35]] },

    // ---------------------------------------------------------------- document
    { n: 'document', t: 'file page paper doc text sheet', cat: 'Files', h: 245,
      s: `${SHADOW(32, 59, 17)}<g class="pg">${M('M16 6h22.5L52 19.5V52a5 5 0 0 1-5 5H16a5 5 0 0 1-5-5V11a5 5 0 0 1 5-5z', 'p')}${M(RR(17, 25, 16, 5, 2.5))}${line('M18 36h27M18 42h27M18 48h17', rule, 2.2)}<path d="M38.5 6.5 51.5 19.5" stroke="#000" stroke-opacity=".1" stroke-width="2"/>${SPEC(16.5, 11, 3.5, 1.2, -10, .7)}<g class="cn"><path d="M37.2 7.4v9a4.5 4.5 0 0 0 4.5 4.5h9z" fill="#000" opacity=".16"/>${M('M38.5 6v9a4.5 4.5 0 0 0 4.5 4.5h9z', 'pd')}</g></g>`,
      b: [['.pg', 'transform-origin:50% 100%']],
      a: [['.pg', `@pg 1.2s ${EIO}`], ['.cn', `@cn 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { pg: '0%,100%{transform:none}10%{transform:scale(1.04,.95)}30%{transform:translateY(-4px) rotate(-3deg) scale(.98,1.03)}46%{transform:translateY(-3px) rotate(-2deg)}62%{transform:translateY(0) scale(1.03,.97)}74%{transform:rotate(1deg)}86%{transform:none}',
           cn: '0%,100%{transform:none}10%{transform:matrix(.9,.1,.1,.9,0,0)}32%{transform:matrix(1.6,-.6,-.6,1.6,0,0)}44%{transform:matrix(1.4,-.4,-.4,1.4,0,0)}54%{transform:matrix(1.5,-.5,-.5,1.5,0,0)}66%{transform:matrix(.92,.08,.08,.92,0,0)}78%{transform:matrix(1.05,-.05,-.05,1.05,0,0)}88%{transform:matrix(.99,.01,.01,.99,0,0)}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.06)}30%{transform:scaleX(.88)}62%{transform:scaleX(1.05)}' },
      snd: [['.cn@10', 'tap', 2600, .25], ['.cn@32', 'paper', .2, .45], ['.pg@62', 'wood', 900, .6], ['.cn@66', 'paper', .1, .3]] },

    // ---------------------------------------------------------------- clipboard
    { n: 'clipboard', t: 'checklist tasks todo list board', cat: 'Files', h: 145,
      s: `${SHADOW(32, 59, 18)}<g class="bd">${M(RR(11, 9, 42, 48, 6), 'o')}${SPEC(15.5, 14, 1, 3.5, 0, .45)}${M(RR(15, 14, 34, 39, 2.5), 'p')}${[25, 34, 43].map((y) => `<path d="${RR(19, y - 3, 6, 6, 1.6)}" fill="#fff" style="stroke:oklch(.78 .04 var(--h))" stroke-width="1.4"/>${line(`M29 ${y}h15`, rule, 2.4)}`).join('')}${[25, 34, 43].map((y, i) => `<path class="k${i + 1}" pathLength="1" d="M19.6 ${y - .4}l2.6 2.8 5-6.4" style="stroke:${ink()}" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}<g class="cl">${M('M23 7h18a3 3 0 0 1 3 3v4.5a2 2 0 0 1-2 2H22a2 2 0 0 1-2-2V10a3 3 0 0 1 3-3z', 'm')}${M(RR(27.5, 3, 9, 7, 3.5), 'm')}<path d="${C(32, 6.4, 1.5)}" fill="#3a3b42"/>${SPEC(25, 9.2, 2.4, .7, 0, .9)}</g></g>`,
      b: [['.bd', 'transform-origin:50% 100%'], ['.cl', 'transform-origin:50% 0'], ['.k1,.k2,.k3', 'stroke-dasharray:1']],
      a: [['.bd', `@bd 1.2s ${EIO}`], ['.cl', `@cl 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`], ['.k1', `@ck .22s cubic-bezier(.6,0,.3,1) .4s`], ['.k2', `@ck .22s cubic-bezier(.6,0,.3,1) .58s`], ['.k3', `@ck .22s cubic-bezier(.6,0,.3,1) .76s`]],
      k: { bd: '0%,100%{transform:none}10%{transform:scale(1.04,.94)}26%{transform:translateY(-5px) rotate(-3deg) scale(.98,1.03)}40%{transform:translateY(0) scale(1.04,.96)}52%{transform:rotate(1.2deg)}64%{transform:rotate(-.6deg)}76%{transform:none}',
           cl: '0%,100%{transform:none}26%{transform:translateY(-1.5px) scaleY(1.12)}40%{transform:scaleY(.8)}52%{transform:scaleY(1.06)}64%{transform:none}',
           ck: '0%{stroke-dashoffset:1}100%{stroke-dashoffset:0}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.06)}26%{transform:scaleX(.84)}40%{transform:scaleX(1.06)}' },
      snd: [['.bd@40', 'wood', 700, .4], ['.cl@40', 'click', .7, 1.1], ['.k1@70', 'tap', 2600, .35], ['.k2@70', 'tap', 2900, .35], ['.k3@70', 'pop', 650, .45]] },

    // ---------------------------------------------------------------- archive box
    { n: 'archive-box', t: 'archive storage box cardboard store backup', cat: 'Files', h: 222,
      s: `${SHADOW(32, 59, 21)}<g class="bx"><g class="pp">${M('M18 31h9.5l2-3H45a2 2 0 0 1 2 2v20H18z')}${M(RR(21, 29.5, 23, 20, 1.5), 'p')}${line('M25 33.5h13M25 37.5h15', rule, 1.6)}</g>${M('M10 27h44l-2.4 26.2a4 4 0 0 1-4 3.8H16.4a4 4 0 0 1-4-3.8z', 'o')}<path d="M10.4 31h43.2" stroke="#000" stroke-opacity=".12" stroke-width="1.4"/>${M(RR(26, 32, 12, 4.6, 2.3), 'q')}${M(RR(21, 40, 22, 11.5, 2.5), 'm')}${M(RR(23, 42, 18, 7.5, 1.5), 'p')}${line('M26 45.8h12', ink(), 2.2)}${SPEC(14, 33, 1, 4, 3, .4)}</g><g class="ld">${M(RR(7, 18, 50, 10, 3.5), 'o')}<path d="M8.5 25.6h47" stroke="#000" stroke-opacity=".14" stroke-width="1.4"/>${SPEC(14, 20.6, 4.5, 1, 0, .6)}</g>`,
      b: [['.bx', 'transform-origin:50% 100%'], ['.ld', 'transform-origin:50% 100%']],
      a: [['.ld', `@ld 1.3s ${EIO}`], ['.pp', `@pp 1.3s ${EIO}`], ['.bx', `@bx 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { ld: '0%,100%{transform:none}10%{transform:translateY(1.5px) scale(1.03,.88)}26%{transform:translateY(-15px) rotate(-6deg)}38%{transform:translateY(-13px) rotate(4deg)}50%{transform:translateY(-14px) rotate(-2deg)}62%{transform:translateY(-14px) rotate(.5deg)}74%{transform:translateY(0) scale(1.06,.84)}84%{transform:translateY(-1.5px) scale(.98,1.04)}92%{transform:none}',
           pp: '0%,16%,100%{transform:none}34%{transform:translateY(-13px) rotate(-1deg)}44%{transform:translateY(-10px) rotate(1deg)}54%{transform:translateY(-12px)}70%{transform:none}',
           bx: '0%,100%{transform:none}10%{transform:scale(1.04,.94)}22%,72%{transform:none}76%{transform:scale(1.05,.93)}86%{transform:scale(.98,1.02)}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.05)}76%{transform:scaleX(1.08)}' },
      snd: [['.ld@10', 'wood', 600, .3], ['.pp@34', 'paper', .2, .35], ['.ld@74', 'wood', 450, .7], ['.ld@74', 'thud', 110, .45]] },

    // ---------------------------------------------------------------- paperclip
    { n: 'paperclip', t: 'attach attachment clip paper', cat: 'Files', h: 305,
      s: `${SHADOW(32, 59, 17)}<g class="sp">${M(poly(rot(rect(35, 37, 29, 33), 35, 37, 7)))}${SPEC(25, 26, 3, 1, 7, .6)}${M(poly(rot(rect(30, 38, 29, 33), 30, 38, -4)), 'p')}${line(poly(rot([[22, 46], [38, 46]], 30, 38, -4)).slice(0, -1), rule, 1.8)}${line(poly(rot([[22, 50], [34, 50]], 30, 38, -4)).slice(0, -1), rule, 1.8)}</g><g class="cp"><path d="${CLIP(1.4, 1.8)}" stroke="#000" stroke-opacity=".16" stroke-width="3.6" stroke-linecap="round"/><path d="${CLIP()}" stroke="url(#mx)" stroke-width="3.6" stroke-linecap="round"/><path d="${CLIP(-.8, -.6)}" stroke="#fff" stroke-opacity=".85" stroke-width=".9" stroke-linecap="round"/></g>`,
      b: [['.cp', 'transform-origin:50% 72%'], ['.sp', 'transform-origin:50% 100%']],
      a: [['.cp', `@cp 1.2s ${EIO}`], ['.sp', `@sp 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { cp: '0%,100%{transform:none}12%{transform:translateY(-6px) scale(.95,1.08)}26%{transform:translateY(1px) scale(1.07,.88)}38%{transform:skewX(-12deg) scaleY(1.04)}50%{transform:skewX(8deg)}62%{transform:skewX(-4.5deg)}74%{transform:skewX(2deg)}86%{transform:skewX(-.8deg)}',
           sp: '0%,100%{transform:none}12%{transform:translateY(-1px)}26%{transform:scale(1.03,.96)}40%{transform:rotate(-1.6deg)}54%{transform:rotate(1deg)}68%{transform:none}',
           shd: '0%,100%{transform:none}26%{transform:scaleX(1.06)}' },
      snd: [['.cp@12', 'tap', 3000, .25], ['.cp@26', 'clink', 3200, .65], ['.sp@26', 'paper', .1, .25], ['.cp@38', 'boing', 300, .4, .35]] },

    // ---------------------------------------------------------------- pencil
    { n: 'pencil', t: 'edit write draw compose sketch', cat: 'Files', h: 92, h2: 10,
      s: `${SHADOW(28, 59, 21)}<g class="pa">${M(RR(4, 40, 46, 16, 3), 'p')}${SPEC(9, 43, 3, .8, 0, .7)}</g><path class="sq" pathLength="1" d="M12 49q3-7 6 0t6 0t6 0t6 0" stroke="#3d3f47" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><g class="pc">${pencil}</g>`,
      b: [['.pc', 'transform-origin:2% 98%'], ['.sq', 'stroke-dasharray:1'], ['.pa', 'transform-origin:50% 100%']],
      a: [['.pc', '@pc 1.4s linear'], ['.sq', '@sq 1.4s linear'], ['.pa', `@pa 1.4s ${EIO}`]],
      k: { pc: '0%{transform:none}9%{transform:translate(-2px,-5px) rotate(-6deg)}20%{transform:translate(0,0) rotate(0)}27%{transform:translate(3px,-3.5px) rotate(-2deg)}34%{transform:translate(6px,0) rotate(1deg)}41%{transform:translate(9px,3.5px) rotate(2deg)}48%{transform:translate(12px,0) rotate(-1deg)}55%{transform:translate(15px,-3.5px) rotate(-2deg)}62%{transform:translate(18px,0) rotate(1deg)}69%{transform:translate(21px,3.5px) rotate(2deg)}76%{transform:translate(24px,0)}86%{transform:translate(12px,-6px) rotate(-7deg)}94%{transform:translate(-1px,.5px) rotate(1deg)}100%{transform:none}',
           sq: '0%,20%{stroke-dashoffset:1}76%,100%{stroke-dashoffset:0}',
           pa: '0%,100%{transform:none}20%{transform:scale(1.02,.96)}30%{transform:none}94%{transform:scale(1.01,.98)}' },
      snd: [['.pc@20', 'wood', 1000, .6], ['.pc@22', 'paper', .35, .3], ['.pc@48', 'paper', .35, .3], ['.pc@94', 'wood', 800, .35]] },

    // ---------------------------------------------------------------- notebook
    { n: 'notebook', t: 'journal notes diary spiral book pad', cat: 'Files', h: 275, h2: 15,
      s: `${SHADOW(33, 59, 19)}<g class="nb"><g class="rb">${M('M40 52h4.4v7.5l-2.2-1.8-2.2 1.8z', 'c')}</g>${M(RR(18, 10, 36, 47, 4), 'pd')}${M(RR(16, 8, 36, 47, 4), 'p')}${line([18, 24, 30, 36, 42, 48].map((y) => `M25 ${y}h23`).join(''), 'oklch(.8 .05 230)', 1.2)}${line('M23.5 10v43', 'oklch(.75 .12 20)', 1)}<g class="cv">${M(RR(16, 8, 36, 47, 4))}${M(RR(25, 15, 19, 10, 2.5), 'w')}${line('M28 19h12M28 22h8', 'oklch(.7 .06 var(--h))', 1.4)}<path d="M45 8h3.2v47H45z" fill="url(#d)"/>${SPEC(24, 30, 1.1, 6, 0, .45)}${SPEC(30, 11, 5, .9, 0, .55)}</g><g class="ci">${M('M16 8 6.2 11.6a2 2 0 0 0-1.3 1.9v35.9a2 2 0 0 0 1.3 1.9L16 55z', 'd')}</g>${coils}</g>`,
      b: [['.cv', 'transform-origin:0 50%'], ['.ci', 'transform-origin:100% 50%;transform:scaleX(0)'], ['.nb', 'transform-origin:50% 100%'], ['.rb', 'transform-origin:50% 0']],
      a: [['.nb', `@nb 1.3s ${EIO}`], ['.cv', `@cv 1.3s ${EIO}`], ['.ci', `@ci 1.3s ${EIO}`], ['.rb', `@rb 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { nb: '0%,100%{transform:none}10%{transform:scale(1.03,.95)}26%{transform:translateY(-2px) scale(.99,1.02)}40%{transform:none}84%{transform:scale(1.03,.96)}92%{transform:none}',
           cv: '0%,100%{transform:none}10%{transform:scaleX(1.02)}30%,70%{transform:scaleX(0)}82%{transform:scaleX(1.04)}90%{transform:scaleX(.99)}',
           ci: '0%,30%{transform:scaleX(0)}42%{transform:scaleX(1.08)}52%{transform:scaleX(.95)}60%{transform:scaleX(1)}70%,100%{transform:scaleX(0)}',
           rb: '0%,100%{transform:none}32%{transform:rotate(14deg)}46%{transform:rotate(-9deg)}60%{transform:rotate(5deg)}72%{transform:rotate(-2deg)}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.05)}42%{transform:translateX(-3px) scaleX(1.12)}60%{transform:translateX(-3px) scaleX(1.1)}84%{transform:scaleX(1.05)}' },
      snd: [['.cv@30', 'paper', .22, .4], ['.ci@42', 'paper', .12, .3], ['.cv@82', 'wood', 650, .6], ['.cv@82', 'thud', 140, .35]] },

    // ---------------------------------------------------------------- printer
    { n: 'printer', t: 'print paper output office document', cat: 'Files', h: 200,
      x: `<clipPath id="cp"><path d="M0 39.6h64V64H0z"/></clipPath>`,
      s: `${SHADOW(32, 58, 22)}<g class="pi">${M(RR(19, 4, 26, 18, 2), 'p')}${line('M23 9h12M23 13h16', rule, 1.5)}</g><g class="bd">${M('M14 15.5h36a4 4 0 0 1 4 4v3.5H10v-3.5a4 4 0 0 1 4-4z', 'k')}<path d="${RR(17, 17.6, 30, 2.2, 1.1)}" fill="#2b2c31"/>${M(RR(6, 22, 52, 25, 7), 'w')}${M(RR(11, 26.5, 14, 5.5, 2), 'q')}${line('M14 29.2h7', 'oklch(.82 .14 var(--h))', 1.6)}${M(C(42, 29.3, 1.7), 'k')}<g class="bt">${M(C(49, 29.3, 2.6))}</g><path d="${RR(12, 37, 40, 3.6, 1.8)}" fill="#2b2c31"/><path d="M13 40.6h38" stroke="#fff" stroke-opacity=".7" stroke-width=".8"/>${SPEC(13, 24.6, 4, .9, 0, .8)}${M('M12 47h40l-1.6 4.6a2 2 0 0 1-1.9 1.4H15.5a2 2 0 0 1-1.9-1.4z', 'k')}</g><g clip-path="url(#cp)"><g class="po">${M(RR(16, 21, 32, 21, 1.5), 'p')}${M(RR(20, 27, 9, 8, 1.5))}${line('M32 28.5h12M32 32.5h9M20 38.5h24', rule, 1.6)}</g></g>`,
      b: [['.bd', 'transform-origin:50% 100%'], ['.bt', 'transform-origin:50% 50%']],
      a: [['.bd', `@bd 1.4s ${EIO}`], ['.bt', `@bt 1.4s ${EIO}`], ['.pi', `@pi 1.4s ${EIO}`], ['.po', `@po 1.4s ${EIO}`], ['.sh', `@shd 1.4s ${EIO}`]],
      k: { bd: '0%,100%{transform:none}8%{transform:scale(1.03,.95)}16%{transform:none}22%{transform:translateX(-.7px)}26%{transform:translateX(.7px)}30%{transform:translateX(-.7px)}34%{transform:translateX(.7px)}38%{transform:translateX(-.6px)}42%{transform:translateX(.6px)}46%{transform:translateX(-.5px)}50%{transform:translateX(.5px)}54%{transform:translateX(-.4px)}58%{transform:none}68%{transform:scale(1.02,.97)}78%{transform:none}',
           bt: '0%,16%,100%{transform:none}8%{transform:scale(1.15,.6)}',
           pi: '0%,100%{transform:none}10%{transform:translateY(-1.5px)}30%{transform:translateY(3px)}46%{transform:translateY(5px)}62%{transform:translateY(6px)}78%{transform:translateY(-1px)}88%{transform:none}',
           po: '0%,18%{transform:none}30%{transform:translateY(5px)}36%{transform:translateY(5.5px)}46%{transform:translateY(10px)}52%{transform:translateY(10.5px)}64%{transform:translateY(16.5px)}74%{transform:translateY(14.5px)}84%,100%{transform:translateY(15px)}',
           shd: '0%,100%{transform:none}8%{transform:scaleX(1.05)}68%{transform:scaleX(1.04)}' },
      snd: [['.bt@8', 'beep', 1318.5, .45, .08], ['.bd@22', 'rumble', .5, .3], ['.po@30', 'paper', .3, .3], ['.po@64', 'paper', .15, .3], ['.bd@68', 'beep', 1760, .6, .1]] },

    // ---------------------------------------------------------------- inbox
    { n: 'inbox', t: 'tray incoming messages mail receive', cat: 'Communication', h: 172, h2: 12,
      s: `${SHADOW(32, 59, 22)}<g class="tr">${M('M9 28h46l-3 24.4a4 4 0 0 1-4 3.6H16a4 4 0 0 1-4-3.6z', 'd')}<g class="ol">${M(RR(16, 20, 32, 26, 2.5), 'p')}${line('M21 26h16M21 30.5h22', rule, 1.8)}</g><g class="nl">${M(RR(16, 20, 32, 26, 2.5), 'p')}${line('M21 26h16M21 30.5h22', rule, 1.8)}${SPEC(20, 22.5, 3, .8, 0, .7)}</g>${M('M6 36h17c.6 3.4 4.2 5.4 9 5.4s8.4-2 9-5.4h17l-3.3 16.6a4.3 4.3 0 0 1-4.2 3.4H13.5a4.3 4.3 0 0 1-4.2-3.4z')}${SPEC(11, 40, 3.5, 1.1, -8, .75)}</g><g class="bg">${M(C(51, 21, 5.6), 'c')}${line('M49.6 19.4l1.8-1.4v6.4', '#fff', 1.9)}${SPEC(49, 18.6, 1.6, .9, -30, .7)}</g>`,
      b: [['.tr', 'transform-origin:50% 100%'], ['.nl', 'opacity:0'], ['.bg', 'transform-origin:50% 50%']],
      a: [['.tr', `@tr 1.2s ${EIO}`], ['.nl', `@nl 1.2s ${EIO}`], ['.ol', `@ol 1.2s ${EIO}`], ['.bg', `@bg 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { tr: '0%,100%{transform:none}10%{transform:scale(.98,1.03)}34%{transform:scale(1.07,.88)}46%{transform:scale(.97,1.04)}58%{transform:scale(1.02,.98)}70%{transform:none}',
           nl: '0%{opacity:0;transform:translateY(-18px) scale(.96,1.04)}12%{opacity:1;transform:translateY(-20px) scale(.97,1.05)}34%{opacity:1;transform:translateY(2px) scale(1.05,.9)}46%{opacity:1;transform:translateY(-3px) scale(.98,1.03)}58%{opacity:1;transform:none}100%{opacity:1;transform:none}',
           ol: '0%,30%,100%{transform:none}36%{transform:translateY(2px)}50%{transform:none}',
           bg: '0%,36%,100%{transform:none}48%{transform:scale(1.4)}60%{transform:scale(.88)}72%{transform:scale(1.06)}84%{transform:none}',
           shd: '0%,100%{transform:none}34%{transform:scaleX(1.1)}46%{transform:scaleX(.96)}' },
      snd: [['.nl@12', 'paper', .18, .3], ['.nl@34', 'thud', 120, .5], ['.nl@34', 'paper', .1, .3], ['.bg@48', 'pop', 700, .65]] },

    // ---------------------------------------------------------------- phone
    { n: 'phone', t: 'call telephone ring contact desk', cat: 'Communication', h: 340,
      s: `${SHADOW(32, 59, 22)}<g class="bs"><g class="cd"><path d="M9.6 25.5c-3 2.5 1 3.6-1.6 6s1.4 3.6-1.2 6 1.4 3.6-1.2 6 1.6 3.2.4 6" stroke="#2c2d33" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>${M(RR(14, 25, 6, 7, 2), 'd')}${M(RR(44, 25, 6, 7, 2), 'd')}${M('M17 30h30c3 0 5 2 5.8 4.8l3.6 15.7c.6 2.8-1.3 5.5-4.3 5.5H11.9c-3 0-4.9-2.7-4.3-5.5l3.6-15.7C12 32 14 30 17 30z')}${SPEC(15.5, 35, 3.5, 1.1, -20, .7)}${M(C(32, 44, 8.6), 'mr')}${M(C(32, 44, 6.9), 'w')}<path d="${dialHoles}" fill="#34363d"/>${M(C(32, 44, 2.2))}<g class="hs">${M('M12 26.5c-3 0-4.5-2-4.2-4.6L8.6 17c.5-2.6 2.6-4 5-4h36.8c2.4 0 4.5 1.4 5 4l.8 4.9c.3 2.6-1.2 4.6-4.2 4.6h-6.5c-2 0-3.2-1.2-3.4-3l-.2-2.5H22.1l-.2 2.5c-.2 1.8-1.4 3-3.4 3z')}${SPEC(16, 15.6, 5, 1.2, -4, .8)}</g></g>`,
      b: [['.bs', 'transform-origin:50% 100%'], ['.cd', 'transform-origin:50% 100%'], ['.hs', 'transform-origin:50% 100%']],
      a: [['.bs', `@bs 1.3s ${EIO}`], ['.hs', `@hs 1.3s ${EIO}`], ['.cd', `@cd 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { bs: '0%,100%{transform:none}8%{transform:scale(1.03,.95)}14%{transform:rotate(-3deg)}20%{transform:rotate(3deg)}26%{transform:rotate(-3deg)}32%{transform:rotate(2.5deg)}38%{transform:rotate(-1.5deg)}46%{transform:none}80%{transform:scale(1.04,.95)}90%{transform:none}',
           hs: '0%,100%{transform:none}8%{transform:translateY(1px)}14%{transform:translateY(-4px) rotate(-6deg)}20%{transform:translateY(-1px) rotate(5deg)}26%{transform:translateY(-4px) rotate(-5deg)}32%{transform:translateY(-1px) rotate(4deg)}38%{transform:translateY(-3px) rotate(-3deg)}46%{transform:none}58%{transform:translateY(-11px) rotate(-7deg)}70%{transform:translateY(-9.5px) rotate(-5deg)}80%{transform:translateY(.5px) rotate(1deg) scale(1.03,.94)}90%{transform:translateY(-1px)}',
           cd: '0%,100%{transform:none}14%,26%{transform:scaleY(1.12)}20%,32%{transform:scaleY(1.03)}46%{transform:none}58%{transform:scaleY(1.32)}70%{transform:scaleY(1.27)}80%{transform:none}',
           shd: '0%,100%{transform:none}14%{transform:translateX(-1.5px)}20%{transform:translateX(1.5px)}26%{transform:translateX(-1.5px)}32%{transform:translateX(1px)}80%{transform:scaleX(1.06)}' },
      snd: [['.hs@14', 'ring', 1568, .7, .3], ['.hs@58', 'tap', 2000, .25], ['.hs@80', 'click', .5, .9], ['.hs@80', 'thud', 140, .35]] },

    // ---------------------------------------------------------------- megaphone
    { n: 'megaphone', t: 'announce announcement loud speaker broadcast marketing', cat: 'Communication', h: 38,
      s: `${SHADOW(28, 59, 18)}<g class="r1"><path d="${ring(9)}" style="stroke:oklch(.72 .17 var(--h))" stroke-width="3" stroke-linecap="round"/></g><g class="r2"><path d="${ring(13)}" style="stroke:oklch(.72 .17 var(--h))" stroke-width="3" stroke-linecap="round"/></g><g class="r3"><path d="${ring(17)}" style="stroke:oklch(.72 .17 var(--h))" stroke-width="3" stroke-linecap="round"/></g><g class="mg">${M('M19 33.5l6-1.8V47a3 3 0 0 1-6 0z', 'q')}${M(RR(5, 24.5, 9, 11, 3), 'q')}${M('M12 25.5 42 14v32L12 34.5z')}${M('M15 24.35 18 23.2V36.8L15 35.65z', 'm')}${M('M28 19.37 32 17.83V42.17L28 40.63z', 'w')}${SPEC(22, 22.6, 6, 1, -21, .75)}${M(E(42, 30, 4.6, 16.4), 'mr')}${M(E(42.8, 30, 2.8, 13.8), 'd')}${SPEC(40.4, 18, 1, 2.2, 15, .85)}</g>`,
      b: [['.mg', 'transform-origin:20% 60%'], ['.r1,.r2,.r3', 'opacity:0;transform-origin:0 50%']],
      a: [['.mg', `@mg 1.2s ${EIO}`], ['.r1', `@rg .7s ${OUT} .3s`], ['.r2', `@rg .7s ${OUT} .44s`], ['.r3', `@rg .7s ${OUT} .58s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { mg: '0%,100%{transform:none}12%{transform:translateX(2px) rotate(3deg) scale(.95)}26%{transform:translateX(-2px) rotate(-4deg) scale(1.07)}34%{transform:rotate(-3deg) scale(.99)}40%{transform:translateX(-1.5px) rotate(-4deg) scale(1.05)}48%{transform:rotate(-3deg) scale(.99)}54%{transform:translateX(-1px) rotate(-3.5deg) scale(1.04)}66%{transform:rotate(-1deg)}80%{transform:rotate(.8deg)}90%{transform:rotate(-.3deg)}',
           rg: '0%{opacity:0;transform:translateX(-5px) scale(.6)}25%{opacity:1}60%{opacity:.85}100%{opacity:0;transform:translateX(4px) scale(1.15)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(.94)}26%{transform:translateX(-1.5px) scaleX(1.06)}' },
      snd: [['.mg@12', 'click', .3, .8], ['.r1@0', 'honk', 440, .7, .14], ['.r2@0', 'honk', 440, .45, .12], ['.r3@0', 'honk', 392, .4, .2]] },

    // ---------------------------------------------------------------- calendar day
    { n: 'calendar-day', t: 'date day schedule event planner today', cat: 'Communication', h: 12,
      s: `${SHADOW(32, 59, 20)}<g class="cal"><g class="p2">${M('M9 26h46v24a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7z', 'p')}<g class="n8"><path d="${E(32, 37.4, 4.4, 4.2)}${E(32, 46.2, 5.2, 4.6)}" style="stroke:oklch(.36 .04 var(--h))" stroke-width="3.8"/></g></g><g class="p1">${M('M9 26h46v24a7 7 0 0 1-7 7H16a7 7 0 0 1-7-7z', 'p')}${line('M25 33h14l-8 17.5', 'oklch(.36 .04 var(--h))', 4.2)}${SPEC(14, 31, 1, 3.5, 0, .5)}</g>${M('M16 12h32a7 7 0 0 1 7 7v8H9v-8a7 7 0 0 1 7-7z')}<path d="${RR(26, 18.6, 12, 3.4, 1.7)}" fill="#fff" opacity=".75"/>${SPEC(14.5, 16, 3.5, 1.1, -25, .8)}<g class="bk">${M('M9 27h46l-1.6-8H10.6z', 'pd')}</g><path d="${C(21.5, 15.5, 2.2)}${C(42.5, 15.5, 2.2)}" fill="#2b2c31"/>${M(RR(19, 5.5, 5, 11.5, 2.5), 'mr')}${M(RR(40, 5.5, 5, 11.5, 2.5), 'mr')}</g>`,
      b: [['.cal', 'transform-origin:50% 100%'], ['.p1', 'transform-origin:50% 0'], ['.bk', 'transform-origin:50% 100%;opacity:0'], ['.n8', 'transform-origin:50% 50%']],
      a: [['.cal', `@cal 1.2s ${EIO}`], ['.p1', `@p1 1.2s ${EIO}`], ['.bk', `@bk 1.2s ${EIO}`], ['.n8', `@n8 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { cal: '0%,100%{transform:none}10%{transform:scale(1.03,.95)}24%{transform:scale(.99,1.02)}36%{transform:none}48%{transform:translateY(-2px)}60%{transform:scale(1.02,.98)}72%{transform:none}',
           p1: '0%,100%{transform:none;opacity:1}12%{transform:scaleY(1.03) skewX(-2deg)}34%,70%{transform:scaleY(0)}88%{transform:scaleY(1.035) skewX(.8deg)}95%{transform:scaleY(.99)}',
           bk: '0%,34%{opacity:0;transform:scaleY(0)}35%{opacity:1;transform:scaleY(.1)}46%{opacity:1;transform:scaleY(1.05)}56%{opacity:1;transform:scaleY(.9)}70%{opacity:0;transform:translateY(-3px) scaleY(.3)}100%{opacity:0;transform:scaleY(0)}',
           n8: '0%,34%,100%{transform:none}48%{transform:scale(1.18)}60%{transform:scale(.94)}72%{transform:scale(1.03)}84%{transform:none}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.06)}48%{transform:scaleX(.94)}60%{transform:scaleX(1.04)}' },
      snd: [['.p1@12', 'paper', .2, .35], ['.p1@34', 'crumple', .12], ['.n8@48', 'pop', 600, .65], ['.cal@60', 'wood', 700, .3], ['.p1@88', 'paper', .12, .45]] },
  ]);
})();
