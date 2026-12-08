/* IconsRoom v2 — "places" pack: Nature, Travel and Home. Original little real objects. */
(() => {
  const { C, RR, SPARK, CAPS, M, SPEC, SHADOW, EIO, OUT, f } = KI.h;

  // ellipse path data
  const E = (cx, cy, rx, ry) => `M${f(cx - rx)} ${cy}a${rx} ${ry} 0 1 0 ${f(2 * rx)} 0a${rx} ${ry} 0 1 0 ${f(-2 * rx)} 0Z`;
  // a leaf from base (bx,by) to tip (tx,ty); w = width control. side: 0 = whole leaf, +1 / -1 = one half (midrib edge)
  const LEAF = (bx, by, tx, ty, w, side = 0) => {
    const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy), nx = -dy / L * w, ny = dx / L * w;
    const P = (t, s) => `${f(bx + dx * t + nx * s)} ${f(by + dy * t + ny * s)}`;
    if (side) return `M${bx} ${by}C${P(.2, side)} ${P(.7, .8 * side)} ${tx} ${ty}Z`;
    return `M${bx} ${by}C${P(.2, 1)} ${P(.7, .8)} ${tx} ${ty}C${P(.7, -.8)} ${P(.2, -1)} ${bx} ${by}Z`;
  };
  // point along a leaf's midrib, pushed sideways by s (in units of w)
  const LP = (bx, by, tx, ty, w, t, s) => {
    const dx = tx - bx, dy = ty - by, L = Math.hypot(dx, dy);
    return `${f(bx + dx * t - dy / L * w * s)} ${f(by + dy * t + dx / L * w * s)}`;
  };
  // shift every "x y" pair of an absolute path by dx
  const SHIFT = (d, dx) => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => `${f(+x + dx)} ${y}`);
  // tent flap fold: keeps the apex and the slanted outer edge fixed while the flap folds onto it
  const FOLD = (t, sg) => `matrix(${f(1 - t)},0,${f(-sg * .3463 * t)},1,0,0)`;
  const VB = (x, y) => `transform-box:view-box;transform-origin:${x}px ${y}px`;

  // ---------- leaf geometry
  const LF = [16, 50, 52, 9, 16];
  const leafVeins = [.28, .5, .72].map((t) => `M${LP(...LF, t, 0)}L${LP(...LF, t + .14, -.55)}M${LP(...LF, t, 0)}L${LP(...LF, t + .14, .55)}`).join('');

  // ---------- potted plant leaves
  const PL1 = [30, 36, 10, 23, 8.5], PL2 = [34, 36, 54, 22, 8.5], PL3 = [30.5, 35, 22, 9.5, 7], PNW = [34, 35, 42, 10, 7.5];
  const rib = (a) => `<path d="M${a[0]} ${a[1]}L${LP(...a, .86, 0)}" style="stroke:oklch(.9 .1 var(--h))" stroke-opacity=".6" stroke-width="1.1" stroke-linecap="round"/>`;

  // ---------- earth continents (one period = 48px)
  const LAND = [
    'M14 15C19 11 26 13 27 18C28 22 24 24 23 28C22.5 32 27 34 28 39C29 44 26 49 23 50C21 45 21 40 18 36C15 32 11 29 12 23C12.5 19 12 17 14 15Z',
    'M36 13C41 10 50 11 54 15C56 18 53 21 49 21C46 21 46 24 48 27C50 31 47 37 44 40C42 42 40 39 39 35C38 31 34 29 34 24C34 20 33 16 36 13Z',
    'M45 45C48 43.5 52 44.5 52 47C52 49 48 49.5 46 48.5C44.5 47.8 44 46 45 45Z',
  ];
  const land = [0, 48].map((dx) => LAND.map((d) => M(SHIFT(d, dx), 'c')).join('')).join('');
  const CLOUD = [CAPS(15, 24, 24, 24, 1.7), CAPS(19, 27.5, 25, 27.5, 1.4), CAPS(36, 41, 46, 41, 1.7), CAPS(40, 13, 46, 13, 1.3)];
  const clouds = [0, 48].map((dx) => CLOUD.map((d) => `<path d="${SHIFT(d, dx)}" fill="url(#w)" opacity=".92"/>`).join('')).join('');

  // ---------- compass ticks
  let ticks = '';
  for (let k = 1; k < 16; k++) {
    const a = (k * 22.5 - 90) * Math.PI / 180, big = k % 4 === 0, r0 = big ? 11.2 : 13;
    ticks += `M${f(32 + Math.cos(a) * r0)} ${f(33 + Math.sin(a) * r0)}L${f(32 + Math.cos(a) * 14.6)} ${f(33 + Math.sin(a) * 14.6)}`;
  }

  // ---------- coffee steam (gooey)
  const steam = (x, cls) => `<g class="${cls}"><path d="${C(x, 17, 3.2)}" fill="url(#lav)"/><path d="${C(x + 1.6, 11.5, 2.6)}" fill="url(#lav)"/><path d="${C(x + .4, 6.8, 1.9)}" fill="url(#lav)"/></g>`;

  KI.add([
    // ---------------------------------------------------------------- leaf
    { n: 'leaf', t: 'nature eco green plant organic autumn foliage', cat: 'Nature', h: 135, h2: 95,
      x: `<clipPath id="cp"><path d="${LEAF(...LF)}"/></clipPath>`,
      s: `${SHADOW(31, 59, 15)}<g class="lf-lf"><path d="M17 49Q12.5 52.5 10.5 57" stroke="url(#o)" stroke-width="3.2" stroke-linecap="round"/>${M(LEAF(...LF, -1))}${M(LEAF(...LF, 1), 'd')}<g clip-path="url(#cp)"><path d="${leafVeins}" style="stroke:oklch(.45 .12 var(--h))" stroke-opacity=".35" stroke-width="1.2" stroke-linecap="round"/></g><path d="M16 50L52 9" style="stroke:oklch(.93 .09 var(--h2))" stroke-width="1.5" stroke-linecap="round" stroke-opacity=".85"/>${SPEC(25, 29, 5.5, 1.5, -48, .75)}${SPEC(19.5, 41, 1.2, 1.2, 0, .5)}</g>`,
      b: [['.lf-lf', VB(16, 50)]],
      a: [['.lf-lf', `@flut 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { flut: '0%,100%{transform:none}10%{transform:rotate(8deg) scale(1.03,.96)}22%{transform:rotate(-16deg) scale(.93,1.04)}27%{transform:rotate(-11deg) scale(.99,1)}32%{transform:rotate(-15deg) scale(.94,1.03)}37%{transform:rotate(-12deg)}48%{transform:rotate(11deg) scale(1.03,.97)}54%{transform:rotate(7deg)}60%{transform:rotate(10deg)}72%{transform:rotate(-5deg)}84%{transform:rotate(2deg)}',
           shd: '0%,100%{transform:none}10%{transform:translateX(2px)}22%{transform:translateX(-4px) scaleX(.9)}48%{transform:translateX(3px) scaleX(1.05)}72%{transform:translateX(-1px)}' },
      snd: [['.lf-lf@10', 'air', .25, 300, 1200, .25], ['.lf-lf@22', 'paper', .25, .6], ['.lf-lf@48', 'paper', .18, .4]] },

    // ---------------------------------------------------------------- potted plant
    { n: 'potted-plant', t: 'plant pot grow houseplant garden sprout nature', cat: 'Nature', h: 150, h2: 30,
      s: `${SHADOW(32, 59, 15)}<g class="pp-pp"><path d="${RR(18, 32.5, 28, 5.5, 2.75)}" style="fill:oklch(.36 .05 50)"/><g class="pp-l3">${M(LEAF(...PL3), 'd')}${rib(PL3)}</g><g class="pp-l1">${M(LEAF(...PL1))}${rib(PL1)}${SPEC(19, 26, 3.5, 1.1, 30, .7)}</g><g class="pp-l2">${M(LEAF(...PL2))}${rib(PL2)}${SPEC(42, 27.5, 3, 1, -30, .55)}</g><g class="pp-nw">${M(LEAF(...PNW))}<path d="${LEAF(...PNW)}" style="fill:oklch(.92 .17 118)" opacity=".42"/>${rib(PNW)}${SPEC(36, 24, 2.6, 1, -70, .7)}</g>${M('M18 41H46L43.3 53.8A3 3 0 0 1 40.4 56.2H23.6A3 3 0 0 1 20.7 53.8Z', 'c')}<path d="M18.3 42.2H45.7L45.3 44.4H18.7Z" fill="#000" opacity=".13"/>${M(RR(15, 35, 34, 7.5, 3.75), 'c')}${SPEC(20, 37.4, 3.4, 1, 0, .75)}${SPEC(23, 47, 1.1, 3.6, 4, .5)}</g>`,
      b: [['.pp-pp', 'transform-origin:50% 100%'], ['.pp-l1', VB(30, 36)], ['.pp-l2', VB(34, 36)], ['.pp-l3', VB(30.5, 35)], ['.pp-nw', VB(34, 35) + ';transform:scale(.32) rotate(-28deg)']],
      a: [['.pp-pp', `@pot 1.3s ${EIO}`], ['.pp-nw', `@grow 1.3s ${EIO}`], ['.pp-l1', `@sp1 1.3s ${EIO} .06s`], ['.pp-l2', `@sp2 1.3s ${EIO} .06s`], ['.pp-l3', `@sp3 1.3s ${EIO} .1s`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { pot: '0%,100%{transform:none}12%{transform:scale(1.07,.91)}30%{transform:scale(.97,1.05)}46%{transform:scale(1.02,.98)}62%{transform:none}',
           grow: '0%{transform:scale(.32) rotate(-28deg)}12%{transform:scale(.26) rotate(-34deg)}40%{transform:scale(1.14) rotate(7deg)}54%{transform:scale(.94) rotate(-3deg)}68%{transform:scale(1.03) rotate(1deg)}82%,100%{transform:none}',
           sp1: '0%,100%{transform:none}14%{transform:rotate(4deg)}38%{transform:rotate(-9deg)}54%{transform:rotate(4deg)}70%{transform:rotate(-1.5deg)}',
           sp2: '0%,100%{transform:none}14%{transform:rotate(-4deg)}38%{transform:rotate(9deg)}54%{transform:rotate(-4deg)}70%{transform:rotate(1.5deg)}',
           sp3: '0%,100%{transform:none}14%{transform:rotate(3deg)}38%{transform:rotate(-7deg)}54%{transform:rotate(3deg)}70%{transform:rotate(-1deg)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(1.08)}30%{transform:scaleX(.95)}' },
      snd: [['.pp-pp@12', 'wood', 420, .5], ['.pp-nw@14', 'sweep', 523.25, 1046.5, .3, .3], ['.pp-nw@40', 'pop', 600, .7], ['.pp-l1@38', 'paper', .15, .3]] },

    // ---------------------------------------------------------------- tree
    { n: 'tree', t: 'nature forest park wind outdoors apple garden', cat: 'Nature', h: 128, h2: 25,
      s: `${SHADOW(32, 59, 15)}<g class="tr-f1">${M(LEAF(45, 13, 53, 7, 3.6))}</g><g class="tr-f2">${M(LEAF(14, 21, 8, 15, 3.2), 'd')}</g><g class="tr-tr">${M('M27.5 56.5C29.5 51 30 44 30 35H34C34 44 34.5 51 36.5 56.5Z', 'o')}<path d="M33.5 44.5 39.5 38.5" stroke="url(#o)" stroke-width="2.6" stroke-linecap="round"/><path d="M31 41v12" stroke="#fff" stroke-opacity=".3" stroke-width="1" stroke-linecap="round"/><g class="tr-cn">${M(C(32, 22, 15), 'd')}${M(C(19.5, 28, 9.5), 'd')}${M(C(44.5, 28, 9.5), 'd')}${M(C(24, 13.5, 8), 'd')}${M(C(40, 13.5, 8), 'd')}${M(C(26, 20, 10.5))}${M(C(40, 18, 7.5))}${M(C(21, 30.5, 6.5))}${SPEC(21, 15, 4.5, 2, -40, .7)}${SPEC(37, 14.5, 2.4, 1.1, -40, .6)}${[[19, 31], [42, 26], [33, 33.5], [30, 13]].map(([x, y]) => `<path d="${C(x, y, 2.6)}" style="fill:oklch(.6 .2 var(--h2))"/><path d="${C(x, y, 2.6)}" fill="url(#s)"/>` + SPEC(x - .9, y - 1, .9, .6, -30, .9)).join('')}</g></g>`,
      b: [['.tr-tr', VB(32, 56)], ['.tr-cn', VB(32, 37)], ['.tr-f1', 'opacity:0'], ['.tr-f2', 'opacity:0']],
      a: [['.tr-tr', `@trunk 1.3s ${EIO}`], ['.tr-cn', `@crown 1.3s ${EIO} .05s`], ['.sh', `@shd 1.3s ${EIO}`], ['.tr-f1', `@fly1 .8s ${OUT} .35s`], ['.tr-f2', `@fly2 .8s ${OUT} .45s`]],
      k: { trunk: '0%,100%{transform:none}10%{transform:rotate(2deg)}28%{transform:rotate(-4deg)}44%{transform:rotate(2.5deg)}60%{transform:rotate(-1.2deg)}76%{transform:rotate(.5deg)}',
           crown: '0%,100%{transform:none}12%{transform:rotate(3deg) scale(1.02,.97)}30%{transform:rotate(-9deg) translateX(-1px) scale(1.05,.95)}46%{transform:rotate(6deg) scale(.97,1.03)}62%{transform:rotate(-3deg) scale(1.01,.99)}78%{transform:rotate(1deg)}',
           shd: '0%,100%{transform:none}28%{transform:translateX(-3px) scaleX(1.06)}44%{transform:translateX(2px)}',
           fly1: '0%{opacity:0;transform:none}15%{opacity:1}100%{opacity:0;transform:translate(-26px,-2px) rotate(-260deg)}',
           fly2: '0%{opacity:0;transform:none}15%{opacity:1}100%{opacity:0;transform:translate(-8px,10px) rotate(-200deg)}' },
      snd: [['.tr-tr@10', 'air', .4, 250, 900, .3], ['.tr-cn@30', 'paper', .3, .6], ['.tr-f1@15', 'air', .2, 1200, 2600, .15], ['.tr-cn@46', 'paper', .2, .4]] },

    // ---------------------------------------------------------------- airplane
    { n: 'airplane', t: 'plane flight travel trip fly holiday airport', cat: 'Travel', h: 220,
      s: `${SHADOW(32, 59, 13)}<g class="ap-sl"><path d="M5 44h8M2 49h7" style="stroke:oklch(.8 .05 var(--h))" stroke-width="1.8" stroke-linecap="round"/></g><g class="ap-ap">${M('M31 25L39 14.5C39.8 13.4 41.6 13.6 41.8 15L41.5 25Z', 'd')}${M('M9 27L7.2 13.5C7 12 8.8 11.2 9.8 12.3L21 25Z')}${M('M8.5 27.5C8.5 25.8 10 24.5 12 24.5H46C52.5 24.5 57 27.8 57 31.5C57 35.3 52.5 38.5 46 38.5H22C15 38.5 9.5 33.5 8.5 27.5Z', 'w')}<path d="M10.8 33.4H55.4C54.6 35 53.3 36.3 51.6 37.2H18.2C15.4 36.6 12.8 35.3 10.8 33.4Z" fill="url(#bu)" opacity=".9"/>${[23, 27.4, 31.8, 36.2, 40.6, 45].map((x) => `<path d="${C(x, 29.4, 1.3)}" style="fill:oklch(.42 .09 var(--h))"/>`).join('')}<path d="M50.3 27.3C52.7 27.4 54.6 28.7 55.7 30.4H50.3Z" style="fill:oklch(.4 .1 var(--h))"/>${SPEC(22, 26.3, 7, .9, 0, .85)}${M('M13 32L4.6 35.8C3.6 36.3 4 37.8 5.1 37.7L19 35.5Z')}${M('M27 33.5L36.5 47C37.3 48.2 39.2 47.8 39.4 46.4L41.5 33.5Z')}${M(RR(31.5, 37.6, 10.5, 4.8, 2.4), 'mr')}<path d="${C(41.2, 40, 1.4)}" fill="#3a3d45"/>${SPEC(32, 36, 2.5, .8, 50, .6)}</g>`,
      b: [['.ap-sl', 'opacity:0']],
      a: [['.ap-ap', `@fly 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`], ['.ap-sl', `@lines 1.3s ${EIO}`]],
      k: { fly: '0%,100%{transform:none}12%{transform:translate(-3px,2px) rotate(5deg)}34%{transform:translate(6px,-9px) rotate(-13deg) scale(1,.86)}52%{transform:translate(3px,4px) rotate(9deg) scale(1,.92)}68%{transform:translate(-2px,-2px) rotate(-4deg)}83%{transform:translate(.5px,.5px) rotate(1.5deg)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:translateX(-3px) scaleX(1.05)}34%{transform:translateX(6px) scaleX(.6);opacity:.5}52%{transform:translateX(3px) scaleX(1.08);opacity:1}68%{transform:scaleX(.92)}',
           lines: '0%,16%{opacity:0;transform:none}30%{opacity:1;transform:translateX(-3px)}50%,100%{opacity:0;transform:translateX(-10px)}' },
      snd: [['.ap-ap@0', 'rumble', .35, .3], ['.ap-ap@12', 'air', .45, 300, 2600, .7], ['.ap-ap@52', 'air', .3, 1800, 500, .35], ['.ap-ap@83', 'rumble', .2, .2]] },

    // ---------------------------------------------------------------- suitcase
    { n: 'suitcase', t: 'luggage travel trip bag holiday trolley baggage', cat: 'Travel', h: 170, h2: 75,
      s: `${SHADOW(32, 59, 19)}<g class="sc-sc">${M(C(17, 55, 2.7), 'q')}${M(C(47, 55, 2.7), 'q')}<g class="sc-hd">${M(RR(23, 15, 3, 21, 1.5), 'mx')}${M(RR(38, 15, 3, 21, 1.5), 'mx')}${M(RR(20, 12.5, 24, 5.5, 2.75), 'q')}${SPEC(25, 13.9, 3, .7, 0, .6)}</g>${M(RR(10, 19.5, 44, 34, 8))}<path d="M14 24.5v24M50 24.5v24" style="stroke:oklch(.5 .1 var(--h))" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>${M(RR(17, 19.5, 5.5, 34, 1.2), 'o')}${M(RR(41.5, 19.5, 5.5, 34, 1.2), 'o')}${M(RR(16, 33, 7.5, 4.6, 1.3), 'm')}${M(RR(40.5, 33, 7.5, 4.6, 1.3), 'm')}${M(C(32, 41, 5), 'c')}<path d="${SPARK(32, 41, 2.8)}" fill="#fff" opacity=".85"/>${SPEC(30, 23.5, 5, 1.1, 0, .75)}${SPEC(13, 28, 1, 3.5, 0, .5)}<g class="sc-tg"><path d="M15 21Q11.5 23 9.6 28.6" style="stroke:oklch(.45 .02 60)" stroke-width="1.1" stroke-linecap="round"/>${M(RR(5, 27.5, 9.4, 12.5, 2.4), 'p')}<path d="${C(9.6, 30.2, 1.1)}" style="fill:oklch(.5 .03 60)"/><path d="M7.6 34h5M7.6 36.6h3.6" style="stroke:oklch(.62 .1 var(--h))" stroke-width="1.1" stroke-linecap="round"/></g></g>`,
      b: [['.sc-sc', 'transform-origin:50% 100%'], ['.sc-tg', VB(15, 21)]],
      a: [['.sc-sc', `@hop 1.3s ${EIO}`], ['.sc-hd', `@ext 1.3s ${EIO}`], ['.sc-tg', `@swing 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { hop: '0%,100%{transform:none}10%{transform:scale(1.06,.92)}28%{transform:translateY(-9px) scale(.96,1.05)}42%{transform:translateY(0) scale(1.1,.9)}54%{transform:scale(.97,1.03)}66%{transform:scale(1.01,.99)}78%{transform:none}',
           ext: '0%,10%,100%{transform:none}28%{transform:translateY(2px)}42%{transform:translateY(-1px)}48%{transform:none}60%{transform:translateY(-10.5px)}67%{transform:translateY(-8px)}74%,88%{transform:translateY(-9px)}',
           swing: '0%,100%{transform:none}10%{transform:rotate(-6deg)}28%{transform:rotate(16deg)}44%{transform:rotate(-18deg)}58%{transform:rotate(10deg)}72%{transform:rotate(-5deg)}86%{transform:rotate(2deg)}',
           shd: '0%,100%{transform:none;opacity:1}10%{transform:scaleX(1.06)}28%{transform:scaleX(.7);opacity:.55}42%{transform:scaleX(1.12);opacity:1}54%{transform:none}' },
      snd: [['.sc-sc@10', 'air', .15, 500, 1200, .15], ['.sc-sc@42', 'thud', 130, .75], ['.sc-sc@42', 'wood', 500, .4], ['.sc-hd@60', 'click', .6, 1], ['.sc-hd@100', 'click', .4, 1.2]] },

    // ---------------------------------------------------------------- compass
    { n: 'compass', t: 'navigation direction explore north travel adventure', cat: 'Travel', h: 25,
      s: `${SHADOW(32, 59, 17)}<g class="cp-cs"><path d="${C(32, 7.5, 3.4)} ${C(32, 7.5, 1.7)}" fill="url(#mr)" fill-rule="evenodd"/><path d="${C(32, 7.5, 3.4)}" stroke="url(#r)" stroke-width="1"/>${M(RR(29.3, 9.3, 5.4, 4.8, 1.6), 'm')}${M(C(32, 33, 22), 'o')}<path d="M16.5 20.5Q19 17 23 15" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/>${M(C(32, 33, 18.5), 'mr')}${M(C(32, 33, 16), 'p')}<path d="${ticks}" style="stroke:oklch(.45 .04 60)" stroke-width="1.1" stroke-linecap="round"/><path d="M32 17.6 33.6 20.4H30.4Z" fill="url(#d)"/><g class="cp-nd">${M('M32 20.5L35.2 33H28.8Z')}${M('M28.8 33H35.2L32 45.5Z', 'k')}${M(C(32, 33, 2.3), 'mr')}</g><path d="M20.5 26A13 13 0 0 1 29 19.6" stroke="#fff" stroke-opacity=".75" stroke-width="1.6" stroke-linecap="round"/>${SPEC(21.5, 23, 2.4, 1, -50, .7)}${SPEC(17.5, 21, 3, 1.1, -45, .6)}</g>`,
      b: [['.cp-nd', VB(32, 33)], ['.cp-cs', 'transform-origin:50% 60%']],
      a: [['.cp-nd', `@spin 1.4s ${EIO}`], ['.cp-cs', `@shake 1.4s ${EIO}`], ['.sh', `@shd 1.4s ${EIO}`]],
      k: { spin: '0%{transform:none}10%{transform:rotate(-24deg)}38%{transform:rotate(430deg)}51%{transform:rotate(326deg)}63%{transform:rotate(388deg)}75%{transform:rotate(350deg)}87%{transform:rotate(363deg)}100%{transform:rotate(360deg)}',
           shake: '0%,100%{transform:none}10%{transform:rotate(-5deg) scale(.97)}26%{transform:rotate(4deg) scale(1.02)}40%{transform:rotate(-2deg)}54%{transform:rotate(1deg)}68%{transform:none}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(.95) translateX(-1px)}26%{transform:scaleX(1.03) translateX(1px)}' },
      snd: [['.cp-nd@10', 'clink', 3600, .3], ['.cp-nd@14', 'air', .3, 700, 2200, .15], ['.cp-nd@51', 'clink', 3200, .35], ['.cp-nd@63', 'clink', 2900, .3], ['.cp-nd@87', 'clink', 4200, .55]] },

    // ---------------------------------------------------------------- tent
    { n: 'tent', t: 'camping outdoors adventure campsite shelter glamping', cat: 'Travel', h: 45, h2: 195,
      x: `<clipPath id="cp"><path d="M32 19.5 43.6 53H20.4Z"/></clipPath><radialGradient id="tglow" cx=".5" cy=".78" r=".6"><stop offset="0" stop-color="#fff6c8"/><stop offset=".45" stop-color="#ffc861"/><stop offset="1" stop-color="#e08a2c" stop-opacity="0"/></radialGradient>`,
      s: `${SHADOW(32, 58, 22)}<g class="tn-tn"><path d="M32.8 11V3.5" stroke="url(#o)" stroke-width="2" stroke-linecap="round"/><g class="tn-fg">${M('M33.6 3.4 44 6.6 33.6 9.8Z', 'c')}</g>${M('M29.6 11.8Q32 7.5 34.4 11.8L53.5 49.6Q55 53 51.5 53H12.5Q9 53 10.5 49.6Z')}<path d="M32 9 53.6 50Q54.8 53 51.5 53H32Z" fill="url(#d)" opacity=".42"/><path d="M32 19.5 43.6 53H20.4Z" style="fill:oklch(.3 .06 var(--h))"/><g clip-path="url(#cp)"><g class="tn-gw"><path d="M18 53C18 40 25 33 32 33S46 40 46 53Z" fill="url(#tglow)"/>${M(RR(29.8, 43, 4.4, 6.5, 1.6), 'c')}<path d="${C(32, 46.2, 1.3)}" fill="#fff8d0"/></g></g><g class="tn-fl">${M('M32 19.5V53H20.4Z', 'd')}</g><g class="tn-fr">${M('M32 19.5 43.6 53H32Z', 'd')}<path d="M32.6 22v30" stroke="#000" stroke-opacity=".18" stroke-width=".9" stroke-dasharray="1.4 1.2"/></g><path d="M8.5 53H55.5" stroke="url(#o)" stroke-width="2.4" stroke-linecap="round"/>${SPEC(23, 26, 7, 1.3, -64, .7)}${SPEC(15, 44, 1.2, 1.2, 0, .5)}</g>`,
      b: [['.tn-tn', 'transform-origin:50% 100%'], ['.tn-fl', VB(32, 19.5)], ['.tn-fr', VB(32, 19.5)], ['.tn-gw', 'opacity:0'], ['.tn-fg', VB(33.6, 6.2)]],
      a: [['.tn-tn', `@breathe 1.3s ${EIO}`], ['.tn-fl', `@fl 1.3s ${EIO}`], ['.tn-fr', `@fr 1.3s ${EIO} .05s`], ['.tn-gw', `@glow 1.3s ease`], ['.tn-fg', `@flag 1.3s ${EIO}`]],
      k: { breathe: '0%,100%{transform:none}10%{transform:scale(1.03,.96)}26%{transform:scale(.99,1.02)}40%{transform:none}90%{transform:scale(1.015,.985)}',
           fl: `0%,100%{transform:none}10%{transform:${FOLD(-.05, 1)}}20%{transform:${FOLD(.45, 1)}}30%{transform:${FOLD(.9, 1)}}40%{transform:${FOLD(.74, 1)}}50%,78%{transform:${FOLD(.82, 1)}}86%{transform:${FOLD(.4, 1)}}93%{transform:${FOLD(-.04, 1)}}`,
           fr: `0%,100%{transform:none}10%{transform:${FOLD(-.05, -1)}}20%{transform:${FOLD(.45, -1)}}30%{transform:${FOLD(.9, -1)}}40%{transform:${FOLD(.74, -1)}}50%,78%{transform:${FOLD(.82, -1)}}86%{transform:${FOLD(.4, -1)}}93%{transform:${FOLD(-.04, -1)}}`,
           glow: '0%,16%{opacity:0}32%{opacity:1}38%{opacity:.7}46%,78%{opacity:1}90%,100%{opacity:0}',
           flag: '0%,100%{transform:none}12%{transform:scaleX(.85) skewY(6deg)}26%{transform:scaleX(1.1) skewY(-9deg)}40%{transform:scaleX(.92) skewY(6deg)}54%{transform:skewY(-3deg)}68%{transform:skewY(1deg)}' },
      snd: [['.tn-fl@12', 'paper', .3, .5], ['.tn-fl@14', 'air', .25, 500, 1500, .2], ['.tn-fl@86', 'paper', .2, .35], ['.tn-fl@93', 'thud', 150, .3]] },

    // ---------------------------------------------------------------- car
    { n: 'car', t: 'vehicle drive road trip auto travel transport', cat: 'Travel', h: 355, h2: 210,
      s: `${SHADOW(32, 56.5, 22)}<g class="car-pf"><path d="${C(6.5, 44, 2.6)}" fill="url(#w)"/><path d="${C(3.5, 41.5, 1.9)}" fill="url(#w)"/></g><g class="car-car"><g class="car-bd">${M(RR(13, 14.5, 38, 4.5, 2.25), 'o')}<path d="M15.5 16.6H48" stroke="#fff" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/>${M(RR(22, 18.5, 2.6, 3, .8), 'q')}${M(RR(40, 18.5, 2.6, 3, .8), 'q')}${M('M16.5 34C18.5 25 22.5 20.5 29.5 20.5H38.5C43.5 20.5 47 24.5 49.5 34Z')}${M('M20.6 32C22 26.6 25 23.6 29.5 23.6H32.6V32Z', 'c')}${M('M35.4 23.6H38.5C41.5 23.6 44 26.6 45.4 32H35.4Z', 'c')}${M('M8 44.5V41C8 37 10.5 34.3 15 33.5L17 33.2H49C54 33.8 57 36.5 57 40.5V44.5C57 46.4 55.6 48 53.6 48H11.4C9.5 48 8 46.4 8 44.5Z')}<path d="M11.3 48A7.7 7.7 0 0 1 26.7 48ZM38.3 48A7.7 7.7 0 0 1 53.7 48Z" style="fill:oklch(.28 .04 var(--h))"/><path d="M33.5 34.5V45" style="stroke:oklch(.4 .12 var(--h))" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/>${M(RR(36, 37, 4.4, 1.5, .75), 'm')}<path d="${C(54.6, 38.4, 1.9)}" style="fill:oklch(.96 .09 95)"/><path d="${RR(8, 37.5, 2, 3.6, 1)}" style="fill:oklch(.6 .2 25)"/>${M(RR(51, 43.6, 7.4, 3.2, 1.6), 'm')}${M(RR(6.4, 43.6, 7, 3.2, 1.6), 'm')}${SPEC(14, 37.5, 3.2, 1, -15, .8)}${SPEC(26, 21.8, 3.5, .7, 0, .6)}${SPEC(24, 26, 1.6, .7, -50, .7)}</g><g class="car-w1">${M(C(19, 48, 6.2), 'q')}${M(C(19, 48, 3), 'mr')}<path d="M19 46v4M17 48h4" style="stroke:oklch(.45 0 0)" stroke-width="1" stroke-linecap="round"/></g><g class="car-w2">${M(C(46, 48, 6.2), 'q')}${M(C(46, 48, 3), 'mr')}<path d="M46 46v4M44 48h4" style="stroke:oklch(.45 0 0)" stroke-width="1" stroke-linecap="round"/></g></g>`,
      b: [['.car-bd', 'transform-origin:50% 100%'], ['.car-pf', 'opacity:0']],
      a: [['.car-car', `@roll 1.2s ${EIO}`], ['.car-bd', `@bounce 1.2s ${EIO}`], ['.car-w1', `@wheel 1.2s ${EIO}`], ['.car-w2', `@wheel 1.2s ${EIO}`], ['.car-pf', `@puff .7s ${OUT} .1s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { roll: '0%,100%{transform:none}10%{transform:translateX(-2px)}32%{transform:translateX(3.5px)}50%{transform:translateX(1px)}68%{transform:translateX(-.5px)}',
           bounce: '0%,100%{transform:none}10%{transform:translateY(1.2px) rotate(1deg) scale(1.02,.97)}28%{transform:translateY(-3.5px) rotate(-3.5deg)}44%{transform:translateY(1px) rotate(2deg) scale(1.02,.96)}58%{transform:translateY(-1.2px) rotate(-1deg)}72%{transform:translateY(.3px) rotate(.4deg)}86%{transform:none}',
           wheel: '0%{transform:none}10%{transform:rotate(-30deg)}50%{transform:rotate(385deg)}68%{transform:rotate(354deg)}84%{transform:rotate(362deg)}100%{transform:rotate(360deg)}',
           puff: '0%{opacity:0;transform:scale(.3)}25%{opacity:1;transform:scale(1)}100%{opacity:0;transform:translate(-5px,-6px) scale(1.5)}',
           shd: '0%,100%{transform:none}10%{transform:translateX(-2px)}28%{transform:translateX(3px) scaleX(.94)}44%{transform:translateX(1px) scaleX(1.05)}' },
      snd: [['.car-car@0', 'rumble', .45, .45], ['.car-pf@25', 'pop', 400, .3], ['.car-bd@44', 'thud', 110, .6], ['.car-bd@72', 'honk', 330, .45, .18]] },

    // ---------------------------------------------------------------- earth
    { n: 'earth', t: 'planet world globe global international travel', cat: 'Travel', h: 235, h2: 140,
      x: `<clipPath id="cp"><path d="${C(32, 30, 23)}"/></clipPath><radialGradient id="edge" cx=".4" cy=".36" r=".68"><stop offset=".55" stop-color="#001040" stop-opacity="0"/><stop offset="1" stop-color="#001040" stop-opacity=".38"/></radialGradient>`,
      s: `${SHADOW(32, 59, 15)}<g class="ea-gb"><path d="${C(32, 30, 23)}" fill="url(#b)"/><g clip-path="url(#cp)"><g class="ea-ct">${land}</g><path d="${E(32, 6.5, 12, 4.5)}" fill="url(#w)"/><path d="${E(32, 54, 10, 3.5)}" fill="url(#w)"/><g class="ea-cd">${clouds}</g></g><path d="${C(32, 30, 23)}" fill="url(#edge)"/><path d="${C(32, 30, 23)}" fill="url(#s)"/><path d="${C(32, 30, 23)}" stroke="url(#r)" stroke-width="1"/>${SPEC(21, 17, 5.5, 2.4, -42, .7)}${SPEC(15.5, 26, 1.3, 1.3, 0, .5)}</g>`,
      b: [['.ea-gb', 'transform-origin:50% 55%']],
      a: [['.ea-ct', `@turn 1.5s ${EIO}`], ['.ea-cd', `@drift 1.5s ${EIO}`], ['.ea-gb', `@tilt 1.5s ${EIO}`], ['.sh', `@shd 1.5s ${EIO}`]],
      k: { turn: '0%{transform:none}12%{transform:translateX(3px)}70%{transform:translateX(-51px)}83%{transform:translateX(-46.5px)}93%{transform:translateX(-48.6px)}100%{transform:translateX(-48px)}',
           drift: '0%{transform:none}16%{transform:translateX(2px)}76%{transform:translateX(-53px)}88%{transform:translateX(-46.5px)}100%{transform:translateX(-48px)}',
           tilt: '0%,100%{transform:none}12%{transform:rotate(-5deg) scale(.96)}40%{transform:rotate(4deg) scale(1.03)}62%{transform:rotate(-2deg)}80%{transform:rotate(.6deg)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(.94)}40%{transform:scaleX(1.05)}' },
      snd: [['.ea-ct@12', 'sweep', 523.25, 1046.5, .45, .35], ['.ea-gb@12', 'air', .4, 300, 1200, .2], ['.ea-ct@70', 'sweep', 1046.5, 783.99, .3, .2]] },

    // ---------------------------------------------------------------- key
    { n: 'key', t: 'unlock door home access rental check-in keychain', cat: 'Home', h: 82,
      s: `${SHADOW(30, 59, 17)}<g class="ky-rg"><path d="${C(14, 34, 7)}" stroke="url(#mx)" stroke-width="2.2"/><path d="${C(14, 34, 7)}" stroke="url(#r)" stroke-width=".8"/>${M(RR(8.5, 40, 11, 16, 4), 'o')}<path d="${C(14, 43.4, 1.4)}" style="fill:oklch(.32 .05 50)"/><path d="M11.2 47.5h5.6M11.2 50.5h4" stroke="#6b3d18" stroke-opacity=".35" stroke-width="1" stroke-linecap="round"/><path d="M14 41v2.4" stroke="url(#mx)" stroke-width="2"/></g><g class="ky-ky">${M(`${C(19, 26, 11)} ${C(19, 26, 4.3)}`, 'b', ' fill-rule="evenodd"')}${M('M28 23H54.5A1.5 1.5 0 0 1 56 24.5V27.5A1.5 1.5 0 0 1 54.5 29H28Z')}${M('M41 28H54V31H51V35.5A1 1 0 0 1 50 36.5H47.6V33.5H45V35.6A1 1 0 0 1 44 36.6H42A1 1 0 0 1 41 35.6Z', 'd')}${M(RR(27.5, 21, 4, 10, 1.6), 'd')}${SPEC(14, 19.5, 4, 1.6, -40, .85)}${SPEC(40, 24.2, 8, .7, 0, .75)}</g>`,
      b: [['.ky-ky', 'transform-origin:50% 50%'], ['.ky-rg', VB(14, 27)]],
      a: [['.ky-ky', `@turn 1.2s ${EIO}`], ['.ky-rg', `@jingle 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { turn: '0%,100%{transform:none}10%{transform:translateX(-2.5px)}24%{transform:translateX(3px) scale(1.03,.97)}34%{transform:translateX(3px) scaleY(.12)}42%{transform:translateX(3px) scaleY(-1.06)}50%,58%{transform:translateX(3px) scaleY(-1)}68%{transform:translateX(3px) scaleY(.12)}78%{transform:translateX(3px) scaleY(1.06)}88%{transform:translateX(1px) scaleY(.98)}',
           jingle: '0%,100%{transform:none}10%{transform:translateX(-2.5px) rotate(6deg)}24%{transform:translateX(3px) rotate(-12deg)}42%{transform:translateX(3px) rotate(14deg)}58%{transform:translateX(3px) rotate(-8deg)}78%{transform:translateX(3px) rotate(7deg)}90%{transform:translateX(1px) rotate(-2deg)}',
           shd: '0%,100%{transform:none}10%{transform:translateX(-2px)}24%,78%{transform:translateX(2.5px)}34%,68%{transform:translateX(2.5px) scaleX(.96)}' },
      snd: [['.ky-ky@24', 'clink', 3600, .35], ['.ky-ky@42', 'click', .7, 1], ['.ky-rg@42', 'clink', 4200, .3], ['.ky-ky@78', 'click', .45, 1.2]] },

    // ---------------------------------------------------------------- lamp
    { n: 'lamp', t: 'light table lamp bedside cosy home switch on', cat: 'Home', h: 85, h2: 340,
      x: `<radialGradient id="lglow" cx=".5" cy="0" r="1"><stop offset="0" style="stop-color:oklch(.97 .12 var(--h))" stop-opacity=".95"/><stop offset=".55" style="stop-color:oklch(.93 .14 var(--h))" stop-opacity=".45"/><stop offset="1" style="stop-color:oklch(.9 .14 var(--h))" stop-opacity="0"/></radialGradient>`,
      s: `${SHADOW(32, 59, 14)}<g class="lp-lp"><g class="lp-gw"><path d="M16 30H48L60 57H4Z" fill="url(#lglow)"/></g>${M(C(32, 32.3, 3.4), 'w')}<g class="lp-bl"><path d="${C(32, 32.3, 3.4)}" style="fill:oklch(.97 .15 var(--h))"/></g>${M(RR(30.6, 31, 2.8, 17, 1.4), 'mx')}${M('M19.5 56C19.5 50.5 24.5 47.6 32 47.6S44.5 50.5 44.5 56Z', 'o')}${M(RR(28.4, 46, 7.2, 3, 1.5), 'm')}<g class="lp-ch"><path d="M45 30.5V38.6" stroke="#9fa2ab" stroke-width="1.2" stroke-dasharray="1.1 .9"/>${M(C(45, 40.4, 1.9), 'o')}</g>${M('M23.5 9H40.5C41.7 9 42.7 9.7 43.1 10.8L50 28.2C50.5 29.6 49.5 31 48 31H16C14.5 31 13.5 29.6 14 28.2L20.9 10.8C21.3 9.7 22.3 9 23.5 9Z', 'c')}<g class="lp-lit"><path d="M23.5 9H40.5C41.7 9 42.7 9.7 43.1 10.8L50 28.2C50.5 29.6 49.5 31 48 31H16C14.5 31 13.5 29.6 14 28.2L20.9 10.8C21.3 9.7 22.3 9 23.5 9Z" style="fill:oklch(.96 .1 var(--h))"/></g>${M(RR(14.5, 27.8, 35, 3.4, 1.7), 'p')}${M(RR(21, 8.4, 22, 2.8, 1.4), 'p')}${SPEC(23, 15, 1.3, 5, 22, .6)}</g>`,
      b: [['.lp-lp', 'transform-origin:50% 100%'], ['.lp-ch', 'transform-origin:50% 0'], ['.lp-gw', 'opacity:0'], ['.lp-lit', 'opacity:0'], ['.lp-bl', 'opacity:0']],
      a: [['.lp-ch', `@pull 1.2s ${EIO}`], ['.lp-lp', `@wob 1.2s ${EIO}`], ['.lp-gw', `@on 1.2s ease`], ['.lp-lit', `@lit 1.2s ease`], ['.lp-bl', `@on 1.2s ease`]],
      k: { pull: '0%,100%{transform:none}12%{transform:scaleY(.9)}26%{transform:scaleY(1.4)}34%{transform:scaleY(.9)}44%{transform:scaleY(1.08)}56%{transform:scaleY(.97)}68%{transform:none}',
           wob: '0%,100%{transform:none}12%{transform:scale(1.01,.99)}26%{transform:rotate(1.6deg) scale(1.02,.98)}40%{transform:rotate(-1.2deg)}54%{transform:rotate(.6deg)}68%{transform:none}',
           on: '0%,25%{opacity:0}29%{opacity:1}33%{opacity:.35}38%,100%{opacity:1}',
           lit: '0%,25%{opacity:0}29%{opacity:.5}33%{opacity:.15}38%,100%{opacity:.5}' },
      snd: [['.lp-ch@12', 'tap', 1800, .2], ['.lp-ch@26', 'click', .7, 1], ['.lp-ch@34', 'click', .3, 1.3]] },

    // ---------------------------------------------------------------- coffee
    { n: 'coffee', t: 'cup mug drink cafe breakfast hot tea morning', cat: 'Home', h: 275,
      x: `<linearGradient id="lav" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color:oklch(.8 .045 var(--h))"/><stop offset="1" style="stop-color:oklch(.9 .03 var(--h))"/></linearGradient>`,
      s: `${SHADOW(30, 58.5, 19)}${M(RR(9, 52, 42, 5, 2.5), 'o')}<path d="M12 53.4H47" stroke="#fff" stroke-opacity=".35" stroke-width=".9" stroke-linecap="round"/><g filter="url(#g)">${steam(24, 'cf-s1')}${steam(31, 'cf-s2')}${steam(38, 'cf-s3')}</g><g class="cf-mg">${M(`${C(45.5, 37, 8)} ${C(45.5, 37, 4.2)}`, 'd', ' fill-rule="evenodd"')}${M('M15 23H45V44C45 49.5 40.5 53 35 53H25C19.5 53 15 49.5 15 44Z')}${M(E(30, 23, 15, 4), 'd')}<g class="cf-cf"><path d="${E(30, 24, 12.6, 2.8)}" style="fill:oklch(.38 .07 55)"/><path d="${E(28, 23.6, 6, 1.1)}" style="fill:oklch(.62 .08 65)" opacity=".7"/></g>${SPEC(19.5, 31, 1.5, 6, 0, .6)}${SPEC(22, 22.2, 3, .6, 0, .6)}</g>`,
      b: [['.cf-mg', 'transform-origin:50% 100%'], ['.cf-s1', 'opacity:0'], ['.cf-s2', 'opacity:0'], ['.cf-s3', 'opacity:0'], ['.cf-cf', 'transform-origin:50% 50%']],
      a: [['.cf-mg', `@set 1.3s ${EIO}`], ['.cf-cf', `@rip 1.3s ${EIO}`], ['.cf-s1', `@st1 1s ${EIO} .2s`], ['.cf-s2', `@st2 1s ${EIO} .32s`], ['.cf-s3', `@st1 1s ${EIO} .44s`]],
      k: { set: '0%,100%{transform:none}10%{transform:scale(1.05,.93)}24%{transform:translateY(-1.5px) scale(.97,1.04)}38%{transform:scale(1.02,.98)}52%{transform:none}',
           rip: '0%,100%{transform:none}12%{transform:scale(1.06,.8)}26%{transform:scale(.86,1.3)}40%{transform:scale(1.06,.82)}54%{transform:scale(.97,1.1)}68%{transform:none}',
           st1: '0%{opacity:0;transform:translateY(8px) scale(.5)}20%{opacity:1;transform:translateY(2px) scale(.9)}50%{opacity:1;transform:translate(2px,-4px) scale(1.05,1.15)}78%{opacity:1;transform:translate(-1.5px,-9px) scale(.95,1.1)}100%{opacity:0;transform:translate(0,-13px) scale(.6)}',
           st2: '0%{opacity:0;transform:translateY(8px) scale(.5)}20%{opacity:1;transform:translateY(2px) scale(.95)}50%{opacity:1;transform:translate(-2px,-5px) scale(1.05,1.2)}78%{opacity:1;transform:translate(1.5px,-10px) scale(.95,1.1)}100%{opacity:0;transform:translate(0,-14px) scale(.6)}' },
      snd: [['.cf-mg@10', 'clink', 2600, .3], ['.cf-cf@26', 'bubble', 523.25, .55], ['.cf-s1@25', 'bubble', 783.99, .3], ['.cf-s2@25', 'bubble', 1046.5, .28], ['.cf-s3@25', 'bubble', 1318.5, .25]] },
  ]);
})();
