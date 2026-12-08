/* IconsRoom v2 — Arrows pack. Chunky extruded glossy arrows, original geometry.
   Every arrow is built from a centre line -> thick band + flared head -> rounded polygon,
   then drawn as a stack of darker "side" layers (extrusion to the bottom-right) under a lit front face. */
(() => {
  const { C, RR, M, SPEC, SHADOW, EIO, OUT, f } = window.KI.h;

  // ---------- geometry ----------
  const P2 = (p) => f(p[0]) + ' ' + f(p[1]);
  // rounded polygon: r is a number or a per-vertex array
  const RP = (pts, r) => {
    const n = pts.length; let d = '';
    for (let i = 0; i < n; i++) {
      const p = pts[(i - 1 + n) % n], c = pts[i], q = pts[(i + 1) % n];
      const r0 = Array.isArray(r) ? r[i] : r;
      const d1 = Math.hypot(p[0] - c[0], p[1] - c[1]) || 1, d2 = Math.hypot(q[0] - c[0], q[1] - c[1]) || 1;
      const rr = Math.min(r0, d1 / 2, d2 / 2);
      const a = [c[0] + (p[0] - c[0]) * rr / d1, c[1] + (p[1] - c[1]) * rr / d1];
      const b = [c[0] + (q[0] - c[0]) * rr / d2, c[1] + (q[1] - c[1]) * rr / d2];
      d += (i ? 'L' : 'M') + P2(a) + 'Q' + P2(c) + ' ' + P2(b);
    }
    return d + 'Z';
  };
  // points on a circle, degrees, screen space (increasing angle = clockwise)
  const arcPts = (cx, cy, R, a0, a1, n) => {
    const o = [];
    for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; o.push([cx + R * Math.cos(a), cy + R * Math.sin(a)]); }
    return o;
  };
  // round the interior corners of a polyline
  const smooth = (pts, rad, n = 6) => {
    const o = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i - 1], c = pts[i], q = pts[i + 1];
      const d1 = Math.hypot(p[0] - c[0], p[1] - c[1]), d2 = Math.hypot(q[0] - c[0], q[1] - c[1]);
      const a = [c[0] + (p[0] - c[0]) * rad / d1, c[1] + (p[1] - c[1]) * rad / d1];
      const b = [c[0] + (q[0] - c[0]) * rad / d2, c[1] + (q[1] - c[1]) * rad / d2];
      for (let k = 0; k <= n; k++) { const t = k / n, u = 1 - t; o.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); }
    }
    o.push(pts[pts.length - 1]);
    return o;
  };
  // centre line -> arrow outline. w shaft width, hw head width, hl head length (head starts at the last point)
  const band = (pts, w, hw, hl) => {
    const N = pts.length, L = [], Rr = [];
    const tan = (i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(N - 1, i + 1)]; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; };
    const out = [], inn = [];
    for (let i = 0; i < N; i++) { const t = tan(i), n = [-t[1], t[0]]; out.push([pts[i][0] + n[0] * w / 2, pts[i][1] + n[1] * w / 2]); inn.push([pts[i][0] - n[0] * w / 2, pts[i][1] - n[1] * w / 2]); }
    const u = tan(N - 1), n = [-u[1], u[0]], e = pts[N - 1];
    const tip = [e[0] + u[0] * hl, e[1] + u[1] * hl];
    out.forEach((p, i) => { L.push(p); Rr.push(i === 0 ? w / 2 : i === N - 1 ? .8 : 1.2); });
    L.push([e[0] + n[0] * hw / 2, e[1] + n[1] * hw / 2]); Rr.push(1.8);
    L.push(tip); Rr.push(1.7);
    L.push([e[0] - n[0] * hw / 2, e[1] - n[1] * hw / 2]); Rr.push(1.8);
    for (let i = N - 1; i >= 0; i--) { L.push(inn[i]); Rr.push(i === 0 ? w / 2 : i === N - 1 ? .8 : 1.2); }
    return [L, Rr];
  };
  const mv = (pts, dx, dy) => pts.map((p) => [p[0] + dx, p[1] + dy]);
  const rot180 = (pts) => pts.map((p) => [64 - p[0], 64 - p[1]]);
  const flipX = (pts) => pts.map((p) => [64 - p[0], p[1]]);

  // side (extrusion) fill for each front material
  const SIDE = { b: ['d', 0], d: ['d', .3], c: ['c', .32], w: ['k', 0], k: ['k', .25], mr: ['m', .1] };
  // extruded solid: darker side layers stepping to the bottom-right, then the lit face
  const X = ([pts, r], m = 'b', dx = 1.5, dy = 2.1) => {
    const [sm, dark] = SIDE[m]; let o = '';
    for (const t of [1, .7, .4]) {
      const d = RP(mv(pts, dx * t, dy * t), r);
      o += `<path d="${d}" fill="url(#${sm})"/>` + (dark ? `<path d="${d}" fill="#000" opacity="${dark}"/>` : '');
    }
    return o + M(RP(pts, r), m);
  };
  // extruded rounded rect (plates, boxes)
  const XR = (x, y, w, h, r, m = 'w', dy = 3.5) => {
    const [sm, dark] = SIDE[m];
    return `<path d="${RR(x + .6, y + dy, w, h, r)}" fill="url(#${sm})"/>` + (dark ? `<path d="${RR(x + .6, y + dy, w, h, r)}" fill="#000" opacity="${dark}"/>` : '') + M(RR(x, y, w, h, r), m);
  };

  // ---------- shapes ----------
  const UP = band([[32, 47], [32, 24]], 13, 34, 18);
  const LEFT = band([[54, 30], [27, 30]], 13, 34, 17);
  const UNDO = band(arcPts(33, 31, 11, 40, -180, 24), 7.5, 18, 9);
  const REDO = band(flipX(arcPts(32, 35, 14, 40, -180, 26)), 9, 22, 11);
  const RF1 = band(arcPts(32, 30, 17, 200, 316, 16), 7.5, 18, 9);
  const RF2 = band(arcPts(32, 30, 17, 20, 136, 16), 7.5, 18, 9);
  const RPA_c = arcPts(22, 32, 11, 160, 270, 10).concat([[37, 21]]);
  const RPA = band(RPA_c, 7, 16.5, 9);
  const RPB = band(rot180(RPA_c), 7, 16.5, 9);
  const SHA = band(smooth([[8, 44], [19, 44], [37, 20], [45, 20]], 6), 7, 17, 10);
  const SHB = band(smooth([[8, 20], [19, 20], [37, 44], [45, 44]], 6), 7, 17, 10);
  const EXT = band([[22, 41], [42, 21]], 8.5, 22, 13);
  const EXN = [[[24, 23], [16, 15]], [[40, 23], [48, 15]], [[24, 39], [16, 47]], [[40, 39], [48, 47]]].map((p) => band(p, 7.5, 18, 9.5));
  const SWT = band([[11, 21], [42, 21]], 8.5, 21, 12);
  const SWB = band([[53, 41], [22, 41]], 8.5, 21, 12);
  const SOU = band([[20, 52], [20, 20]], 9, 21, 13);
  const SOD = band([[44, 7], [44, 39]], 9, 21, 13);
  // trending line + head
  const TL = [[13, 45], [24, 33], [32, 39], [45, 25]];
  const TLd = 'M' + TL.map(P2).join('L');
  const TH = (() => { const e = TL[3], s = TL[2], l = Math.hypot(e[0] - s[0], e[1] - s[1]), u = [(e[0] - s[0]) / l, (e[1] - s[1]) / l], n = [-u[1], u[0]];
    return [[[e[0] + n[0] * 9 - u[0] * 2, e[1] + n[1] * 9 - u[1] * 2], [e[0] + u[0] * 12, e[1] + u[1] * 12], [e[0] - n[0] * 9 - u[0] * 2, e[1] - n[1] * 9 - u[1] * 2]], [2.2, 1.8, 2.2]]; })();

  const front = (b) => RP(b[0], b[1]);

  window.KI.add([
    // ---------------------------------------------------------------- arrow-up
    { n: 'arrow-up', t: 'up upload rise top increase north', cat: 'Arrows', h: 72,
      s: `${SHADOW(32, 59, 19)}<g class="pd">${XR(11, 47, 42, 8.5, 4.25, 'mr', 3)}${SPEC(19, 49, 4, 1, 0, .8)}</g><g class="au">${X(UP)}${SPEC(28.5, 14, 4.2, 1.6, -52, .8)}${SPEC(29, 34, 1.2, 4.5, 0, .55)}</g>`,
      b: [['.au', 'transform-origin:50% 100%'], ['.pd', 'transform-origin:50% 100%']],
      a: [['.au', `@hop 1.2s ${EIO}`], ['.pd', `@pad 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { hop: '0%,100%{transform:none}12%{transform:scale(1.1,.84)}32%{transform:translateY(-11px) scale(.9,1.12)}46%{transform:translateY(-12px) scale(.98,1.02)}62%{transform:translateY(0) scale(1.14,.86)}74%{transform:translateY(-2.5px) scale(.97,1.04)}86%{transform:translateY(0) scale(1.02,.98)}',
           pad: '0%,100%{transform:none}12%{transform:scale(1.04,.78)}26%{transform:scale(.98,1.08)}40%,56%{transform:none}62%{transform:scale(1.05,.8)}74%{transform:scale(.99,1.04)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(1.06)}40%{transform:scaleX(.88)}62%{transform:scaleX(1.1)}' },
      snd: [['.au@12', 'click', .35, .9], ['.au@14', 'sweep', 523.25, 1318.5, .5, .2], ['.au@62', 'thud', 120, .7], ['.au@62', 'pop', 520, .35], ['.au@74', 'tap', 3200, .25]] },

    // ---------------------------------------------------------------- arrow-left
    { n: 'arrow-left', t: 'left back previous west return', cat: 'Arrows', h: 24, h2: 60,
      s: `${SHADOW(33, 59, 19)}<g class="sp"><path d="${RR(44, 21, 16, 3.4, 1.7)}" fill="url(#c)"/><path d="${RR(50, 29, 12, 3.4, 1.7)}" fill="url(#c)"/><path d="${RR(44, 37, 16, 3.4, 1.7)}" fill="url(#c)"/></g><g class="al">${X(LEFT)}${SPEC(21, 21, 4.5, 1.5, -40, .8)}${SPEC(40, 26.5, 7, 1.2, 0, .6)}</g>`,
      b: [['.sp', 'opacity:0'], ['.al', 'transform-origin:0% 50%']],
      a: [['.al', `@dash 1.1s ${EIO}`], ['.sp', `@lines 1.1s ${EIO}`], ['.sh', `@shd 1.1s ${EIO}`]],
      k: { dash: '0%,100%{transform:none}13%{transform:translateX(5px) scale(.92,1.05)}32%{transform:translateX(-6px) scale(1.12,.9)}44%{transform:translateX(-5px) scale(.9,1.08)}58%{transform:translateX(1.5px) scale(1.02,.98)}72%{transform:translateX(-.6px)}86%{transform:translateX(.2px)}',
           lines: '0%,14%{opacity:0;transform:translateX(4px) scaleX(.3)}28%{opacity:1;transform:translateX(-4px) scaleX(1)}52%{opacity:0;transform:translateX(-14px) scaleX(.5)}100%{opacity:0}',
           shd: '0%,100%{transform:none}13%{transform:translateX(4px)}32%{transform:translateX(-5px) scaleX(1.06)}58%{transform:translateX(1px)}' },
      snd: [['.al@13', 'click', .3, .9], ['.al@14', 'sweep', 1318.5, 659.25, .5, .16], ['.al@32', 'thud', 150, .6], ['.al@32', 'click', .35, 1.1], ['.al@58', 'tap', 3000, .25]] },

    // ---------------------------------------------------------------- undo
    { n: 'undo', t: 'undo back revert history keyboard', cat: 'Arrows', h: 218,
      s: `${SHADOW(32, 59, 23)}<g class="ky">${XR(6, 7, 52, 46, 13, 'w', 4)}${SPEC(15, 12.5, 5, 1.3, 0, .9)}<g class="ua">${X(UNDO, 'b', 1, 1.5)}${SPEC(25.5, 22.5, 3, 1.2, -45, .85)}</g></g>`,
      b: [['.ky', 'transform-origin:50% 100%'], ['.ua', 'transform-box:view-box;transform-origin:33px 31px']],
      a: [['.ky', `@press 1.2s ${EIO}`], ['.ua', `@curl 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { press: '0%,100%{transform:none}12%{transform:translateY(2.5px) scale(1.02,.93)}26%{transform:translateY(-1px) scale(.99,1.02)}40%{transform:none}',
           curl: '0%,100%{transform:none}12%{transform:rotate(9deg) scale(.94)}40%{transform:rotate(-46deg) scale(1.08)}56%{transform:rotate(9deg) scale(.98)}70%{transform:rotate(-4deg)}84%{transform:rotate(1.5deg)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(1.05)}26%{transform:scaleX(.97)}' },
      snd: [['.ky@12', 'click', .7, 1], ['.ua@14', 'sweep', 1046.5, 523.25, .4, .22], ['.ky@26', 'tap', 2800, .25], ['.ua@56', 'pop', 480, .35]] },

    // ---------------------------------------------------------------- redo
    { n: 'redo', t: 'redo forward repeat again history', cat: 'Arrows', h: 290,
      s: `${SHADOW(32, 59, 15)}<g class="ra">${X(REDO)}${SPEC(24, 20.5, 4.5, 1.6, -28, .85)}${SPEC(15.5, 34, 1.2, 3.5, 10, .55)}</g>`,
      b: [['.ra', 'transform-origin:50% 100%']],
      a: [['.ra', `@flip 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { flip: '0%,100%{transform:none}12%{transform:translateY(1px) rotate(-8deg) scale(1.08,.88)}36%{transform:translate(3px,-11px) rotate(28deg) scale(.95,1.06)}56%{transform:translateY(0) rotate(-4deg) scale(1.1,.9)}70%{transform:translateY(-2px) rotate(3deg) scale(.98,1.03)}84%{transform:rotate(-1deg)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:scaleX(1.08)}36%{transform:translateX(3px) scaleX(.7);opacity:.6}56%{transform:scaleX(1.12);opacity:1}' },
      snd: [['.ra@12', 'click', .3, .9], ['.ra@14', 'sweep', 659.25, 1318.5, .45, .2], ['.ra@56', 'thud', 130, .65], ['.ra@56', 'click', .35, 1.1], ['.ra@70', 'tap', 3000, .3]] },

    // ---------------------------------------------------------------- refresh-cw
    { n: 'refresh-cw', t: 'refresh reload sync update rotate clockwise', cat: 'Arrows', h: 192, h2: 160,
      s: `${SHADOW(32, 59, 17)}<g class="rf">${X(RF1)}${X(RF2, 'c')}${SPEC(15, 22, 4, 1.5, -62, .85)}${SPEC(46, 41, 2.5, 1, -60, .5)}</g>`,
      b: [['.rf', 'transform-box:view-box;transform-origin:32px 30px']],
      a: [['.rf', `@spin 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { spin: '0%{transform:none}12%{transform:rotate(-24deg) scale(.92)}54%{transform:rotate(384deg) scale(1.06)}68%{transform:rotate(352deg) scale(.98)}82%{transform:rotate(363deg)}100%{transform:rotate(360deg)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(.92)}54%{transform:scaleX(1.1)}68%{transform:scaleX(.97)}' },
      snd: [['.rf@12', 'click', .35, .9], ['.rf@14', 'sweep', 523.25, 1568, .45, .5], ['.rf@54', 'click', .6, 1.2], ['.rf@68', 'tap', 3200, .3]] },

    // ---------------------------------------------------------------- repeat
    { n: 'repeat', t: 'repeat loop cycle again recurring', cat: 'Arrows', h: 338,
      x: `<clipPath id="cp"><path d="${front(RPA)}"/><path d="${front(RPB)}"/></clipPath>`,
      s: `${SHADOW(32, 59, 19)}<g class="lp">${X(RPA)}${X(RPB)}<g clip-path="url(#cp)"><path class="gl" pathLength="1" d="M22 21H42A11 11 0 0 1 42 43H22A11 11 0 0 1 22 21Z" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>${SPEC(13.5, 26, 3.6, 1.3, -60, .85)}${SPEC(28, 19.4, 4, .9, 0, .6)}</g>`,
      b: [['.gl', 'stroke-dasharray:.2 .8;opacity:0']],
      a: [['.lp', `@turn 1.3s ${EIO}`], ['.gl', `@run 1.1s ${EIO} .1s`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { turn: '0%,100%{transform:none}12%{transform:rotate(-8deg) scale(.94)}40%{transform:rotate(16deg) scale(1.07)}56%{transform:rotate(-6deg) scale(.98)}70%{transform:rotate(2.5deg)}84%{transform:rotate(-.8deg)}',
           run: '0%{opacity:0;stroke-dashoffset:.05}12%{opacity:1}80%{opacity:1}100%{opacity:0;stroke-dashoffset:-1.05}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(.94)}40%{transform:scaleX(1.08)}' },
      snd: [['.lp@12', 'click', .3, .9], ['.gl@12', 'sweep', 659.25, 1318.5, .35, .3], ['.lp@40', 'click', .6, 1.1], ['.gl@55', 'sweep', 1318.5, 659.25, .3, .3], ['.lp@56', 'tap', 2600, .3]] },

    // ---------------------------------------------------------------- shuffle
    { n: 'shuffle', t: 'shuffle random mix crossing', cat: 'Arrows', h: 42, h2: 258,
      s: `${SHADOW(32, 59, 21)}<g class="sb">${X(SHB, 'c')}<path d="${front(SHB)}" style="fill:oklch(.6 .17 var(--h2))" opacity=".6"/>${SPEC(22, 18.6, 2.5, .8, 0, .55)}${SPEC(47, 41, 2.4, .9, -30, .75)}</g><g class="sa">${X(SHA)}${SPEC(31, 26, 3.5, 1, -53, .75)}${SPEC(47, 17, 2.6, 1, -30, .8)}</g>`,
      a: [['.sa', `@sa 1.2s ${EIO}`], ['.sb', `@sb 1.2s ${EIO} .07s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { sa: '0%,100%{transform:none}12%{transform:translate(-2px,-2px)}36%{transform:translate(3px,8px) scale(1.05,.94)}52%{transform:translate(-1px,-2.5px)}66%{transform:translateY(1px)}80%{transform:translateY(-.3px)}',
           sb: '0%,100%{transform:none}12%{transform:translate(-2px,2px)}36%{transform:translate(3px,-8px) scale(1.05,.94)}52%{transform:translate(-1px,2.5px)}66%{transform:translateY(-1px)}80%{transform:translateY(.3px)}',
           shd: '0%,100%{transform:none}36%{transform:translateX(3px) scaleX(1.06)}52%{transform:translateX(-1px)}' },
      snd: [['.sa@12', 'click', .3, .9], ['.sa@14', 'sweep', 659.25, 1318.5, .35, .18], ['.sb@14', 'sweep', 1318.5, 659.25, .3, .18], ['.sa@36', 'click', .6, 1.1], ['.sa@52', 'tap', 3000, .25]] },

    // ---------------------------------------------------------------- external-link
    { n: 'external-link', t: 'external link open new window outside share', cat: 'Arrows', h: 252,
      s: `${SHADOW(28, 59, 18)}<g class="bx">${XR(7, 17, 37, 37, 10, 'w', 3.5)}<path d="${RR(13, 23, 25, 25, 6)}" style="fill:oklch(.9 .03 var(--h))"/><path d="M13.5 29a6 6 0 0 1 6-6h12" style="stroke:oklch(.8 .05 var(--h))" stroke-width="1.4" stroke-linecap="round"/>${SPEC(15, 20.6, 4.5, 1, 0, .9)}</g><g class="ar">${X(EXT)}${SPEC(41, 14.5, 3.2, 1.3, -45, .85)}${SPEC(28, 32.5, 1, 4, 45, .55)}</g>`,
      b: [['.bx', 'transform-origin:50% 100%']],
      a: [['.ar', `@shoot 1.2s ${EIO}`], ['.bx', `@box 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { shoot: '0%,100%{transform:none}12%{transform:translate(-3px,3px) scale(.93)}32%{transform:translate(9px,-9px) scale(1.06,.94)}46%{transform:translate(7px,-7px) scale(1)}64%{transform:translate(-1.8px,1.8px) scale(.97)}78%{transform:translate(.6px,-.6px)}90%{transform:none}',
           box: '0%,100%{transform:none}12%{transform:scale(1.03,.95)}30%{transform:scale(.98,1.03)}44%,58%{transform:none}64%{transform:scale(1.04,.94)}78%{transform:scale(.99,1.02)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(1.04)}32%{transform:translateX(3px) scaleX(1.05)}64%{transform:scaleX(1.06)}' },
      snd: [['.ar@12', 'click', .3, .9], ['.ar@14', 'sweep', 783.99, 1568, .6, .18], ['.ar@64', 'thud', 150, .45], ['.ar@64', 'click', .4, 1]] },

    // ---------------------------------------------------------------- expand
    { n: 'expand', t: 'expand fullscreen maximize enlarge grow', cat: 'Arrows', h: 312,
      s: `${SHADOW(32, 59, 18)}<g class="e1">${X(EXN[0])}${SPEC(12.5, 14, 2.6, 1, -45, .85)}</g><g class="e2">${X(EXN[1])}${SPEC(46.5, 11, 2.4, .9, 45, .7)}</g><g class="e3">${X(EXN[2])}${SPEC(12, 46, 2.2, .8, 45, .6)}</g><g class="e4">${X(EXN[3])}</g><g class="wn">${XR(21, 20, 22, 22, 6.5, 'w', 2.5)}<path d="${RR(25.5, 24.5, 13, 13, 3.5)}" style="fill:oklch(.88 .06 var(--h))"/>${SPEC(26.5, 22.6, 3, .9, 0, .9)}</g>`,
      a: [['.e1', `@e1 1.1s ${EIO}`], ['.e2', `@e2 1.1s ${EIO}`], ['.e3', `@e3 1.1s ${EIO}`], ['.e4', `@e4 1.1s ${EIO}`], ['.wn', `@wn 1.1s ${EIO}`], ['.sh', `@shd 1.1s ${EIO}`]],
      k: { e1: '0%,100%{transform:none}12%{transform:translate(3px,3px)}34%{transform:translate(-3.5px,-3.5px)}50%{transform:translate(1px,1px)}64%{transform:translate(-.4px,-.4px)}',
           e2: '0%,100%{transform:none}12%{transform:translate(-3px,3px)}34%{transform:translate(3.5px,-3.5px)}50%{transform:translate(-1px,1px)}64%{transform:translate(.4px,-.4px)}',
           e3: '0%,100%{transform:none}12%{transform:translate(3px,-3px)}34%{transform:translate(-3.5px,3.5px)}50%{transform:translate(1px,-1px)}64%{transform:translate(-.4px,.4px)}',
           e4: '0%,100%{transform:none}12%{transform:translate(-3px,-3px)}34%{transform:translate(3.5px,3.5px)}50%{transform:translate(-1px,-1px)}64%{transform:translate(.4px,.4px)}',
           wn: '0%,100%{transform:none}12%{transform:scale(.8)}34%{transform:scale(1.3)}50%{transform:scale(.93)}64%{transform:scale(1.04)}80%{transform:scale(.99)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(.88)}34%{transform:scaleX(1.14)}50%{transform:scaleX(.97)}' },
      snd: [['.wn@12', 'click', .35, .9], ['.wn@14', 'sweep', 523.25, 1318.5, .45, .2], ['.wn@34', 'pop', 450, .65], ['.wn@64', 'tap', 3000, .25]] },

    // ---------------------------------------------------------------- swap
    { n: 'swap', t: 'swap exchange transfer switch both ways', cat: 'Arrows', h: 6, h2: 205,
      s: `${SHADOW(32, 59, 21)}<g class="tb">${X(SWB, 'c')}${SPEC(30, 38.6, 5, .9, 0, .55)}${SPEC(14, 36, 2.5, 1, -40, .7)}</g><g class="ta">${X(SWT)}${SPEC(19, 18.6, 5, 1, 0, .75)}${SPEC(43.5, 14.5, 2.4, 1, -55, .85)}</g>`,
      a: [['.ta', `@ta 1.1s ${EIO}`], ['.tb', `@tb 1.1s ${EIO} .08s`], ['.sh', `@shd 1.1s ${EIO}`]],
      k: { ta: '0%,100%{transform:none}12%{transform:translateX(-4px) scale(.95,1.04)}34%{transform:translate(7px,2px) scale(1.1,.9)}50%{transform:translateX(-2px)}64%{transform:translateX(1px)}78%{transform:translateX(-.3px)}',
           tb: '0%,100%{transform:none}12%{transform:translateX(4px) scale(.95,1.04)}34%{transform:translate(-7px,-2px) scale(1.1,.9)}50%{transform:translateX(2px)}64%{transform:translateX(-1px)}78%{transform:translateX(.3px)}',
           shd: '0%,100%{transform:none}34%{transform:scaleX(1.1)}50%{transform:scaleX(.97)}' },
      snd: [['.ta@12', 'click', .3, .9], ['.ta@14', 'sweep', 659.25, 1318.5, .4, .18], ['.tb@14', 'sweep', 1318.5, 659.25, .35, .18], ['.ta@34', 'click', .6, 1.1], ['.ta@50', 'tap', 2800, .25]] },

    // ---------------------------------------------------------------- trending-up
    { n: 'trending-up', t: 'trending growth chart stats increase graph', cat: 'Arrows', h: 148,
      s: `${SHADOW(32, 59, 22)}<g class="pt">${XR(6, 11, 52, 44, 11, 'w', 3.5)}<path d="M13 23.5h38M13 33.5h38M13 43.5h38" style="stroke:oklch(.9 .025 var(--h))" stroke-width="1.3" stroke-linecap="round"/>${SPEC(16, 14.6, 6, 1.1, 0, .9)}</g><g class="lg"><path class="ln" pathLength="1" d="${'M' + mv(TL, 1.2, 1.8).map(P2).join('L')}" stroke="url(#du)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path class="ln" pathLength="1" d="${TLd}" stroke="url(#bu)" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path class="ln" pathLength="1" d="${'M' + mv(TL, -.9, -1.1).map(P2).join('L')}" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="hd">${X(TH)}${SPEC(46.5, 21.5, 2.2, 1, -45, .85)}</g>`,
      b: [['.ln', 'stroke-dasharray:1'], ['.lg', 'transform-origin:0% 100%']],
      a: [['.ln', `@draw .5s cubic-bezier(.5,0,.3,1) .1s`], ['.hd', `@pop 1.2s ${EIO}`], ['.pt', `@plate 1.2s ${EIO}`], ['.lg', `@lg 1.2s ${EIO}`]],
      k: { draw: '0%{stroke-dashoffset:1}100%{stroke-dashoffset:0}',
           pop: '0%,42%{transform:translate(-11px,12px) scale(0)}56%{transform:translate(1.5px,-1.5px) scale(1.4)}68%{transform:scale(.88)}80%{transform:scale(1.06)}90%{transform:scale(.98)}100%{transform:none}',
           plate: '0%,100%{transform:none}8%{transform:scale(1.02,.96)}20%{transform:none}56%{transform:scale(.99,1.02)}70%{transform:none}',
           lg: '0%,100%{transform:none}56%{transform:translate(.6px,-.8px)}70%{transform:none}' },
      snd: [['.ln@0', 'sweep', 523.25, 1568, .45, .5], ['.ln@40', 'tap', 2600, .3], ['.hd@56', 'pop', 700, .7], ['.hd@56', 'click', .35, 1.2]] },

    // ---------------------------------------------------------------- sort
    { n: 'sort', t: 'sort order arrange up down ascending descending', cat: 'Arrows', h: 262, h2: 78,
      s: `${SHADOW(32, 59, 20)}<g class="sd">${X(SOD, 'c')}${SPEC(41.6, 18, 1, 5, 0, .7)}${SPEC(37.5, 39.5, 2.5, .9, 40, .6)}</g><g class="su">${X(SOU)}${SPEC(16, 15, 3.5, 1.2, -50, .85)}${SPEC(17.6, 33, 1, 5, 0, .6)}</g>`,
      b: [['.su,.sd', 'transform-origin:50% 50%']],
      a: [['.su', `@su 1.2s ${EIO}`], ['.sd', `@sd 1.2s ${EIO} .09s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { su: '0%,100%{transform:none}12%{transform:translateY(3px) scale(1.06,.92)}34%{transform:translateY(-6px) scale(.92,1.1)}50%{transform:translateY(1.5px) scale(1.04,.97)}64%{transform:translateY(-.6px)}78%{transform:translateY(.2px)}',
           sd: '0%,100%{transform:none}12%{transform:translateY(-3px) scale(1.06,.92)}34%{transform:translateY(5px) scale(.92,1.1)}50%{transform:translateY(-1.5px) scale(1.04,.97)}64%{transform:translateY(.6px)}78%{transform:translateY(-.2px)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(.95)}34%{transform:scaleX(1.08)}50%{transform:scaleX(.98)}' },
      snd: [['.su@12', 'click', .3, .9], ['.su@14', 'sweep', 659.25, 1318.5, .4, .18], ['.sd@14', 'sweep', 1318.5, 659.25, .35, .18], ['.su@34', 'click', .6, 1.1], ['.sd@50', 'tap', 1800, .3]] },
  ]);
})();
