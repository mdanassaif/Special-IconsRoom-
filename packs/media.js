/* IconsRoom v2 — Media pack. Original 64×64 drawings: play-pause, headphones, microphone, video-camera,
   clapperboard, picture, speaker, vinyl, radio, gamepad, guitar, tv. */
(() => {
  const { C, RR, SPARK, CAPS, M, SPEC, SHADOW, EIO, OUT, f } = KI.h;

  // scale every x y pair of an absolute M/L/C path about (cx,cy)
  const SCL = (d, s, cx, cy) => d.replace(/(-?\d*\.?\d+)[ ,](-?\d*\.?\d+)/g, (_, x, y) => `${f(cx + (x - cx) * s)} ${f(cy + (y - cy) * s)}`);

  // ---------- guitar geometry: drawn upright in local units, rotated 40° and placed (baked, no transform attr)
  const G = (() => {
    const th = 40 * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th), ox = 27, oy = 35.5;
    const T = (x, y) => [f(ox + x * cs - y * sn), f(oy + x * sn + y * cs)];
    const poly = (pts) => 'M' + pts.map((p) => T(p[0], p[1]).join(' ')).join('L') + 'Z';
    const arc = (cx, cy, r, a0, a1, n) => { const o = []; for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n) * Math.PI / 180; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };
    const body = poly([...arc(0, 9, 11.5, -55.7, 235.7, 34), ...arc(0, -6, 8.5, 139.7, 400.3, 26)]);
    const pt = (x, y) => T(x, y);
    const line = (x1, y1, x2, y2) => { const a = T(x1, y1), b = T(x2, y2); return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`; };
    return { T, poly, body, pt, line };
  })();

  KI.add([
    // ---------------------------------------------------------------- play-pause
    { n: 'play-pause', t: 'play pause media start stop button toggle video audio', cat: 'Media', h: 350,
      s: `${SHADOW(32, 58, 17)}<g class="rp"><path d="${C(32, 30, 24)}" stroke="url(#b)" stroke-width="2.2"/></g><g class="bt">${M(C(32, 30, 24), 'mr')}${M(C(32, 30, 20))}${SPEC(22.5, 19.5, 6, 2.6, -42, .75)}${SPEC(16.5, 31, 1.2, 3.4, 0, .45)}<g class="pl"><path d="M27 19.8 42.6 30 27 40.2z" fill="url(#w)" stroke="url(#w)" stroke-width="3.4" stroke-linejoin="round"/><path d="M27 19.8 42.6 30 27 40.2z" fill="url(#s)"/></g><g class="pa">${M(RR(23.5, 20, 6.2, 20, 3.1), 'w')}${M(RR(34.3, 20, 6.2, 20, 3.1), 'w')}</g></g>`,
      b: [['.pa', 'opacity:0;transform:scale(.3)'], ['.rp', 'opacity:0']],
      a: [['.bt', `@press 1.2s ${EIO}`], ['.pl', `@pl 1.2s ${EIO}`], ['.pa', `@pa 1.2s ${EIO}`], ['.rp', `@rp .7s ${OUT} .22s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { press: '0%,100%{transform:none}9%{transform:scale(1.04)}20%{transform:scale(.9)}32%{transform:scale(1.06)}44%{transform:scale(.98)}56%{transform:none}70%{transform:scale(.94)}82%{transform:scale(1.03)}92%{transform:scale(.995)}',
           pl: '0%,100%{transform:none;opacity:1}18%{transform:scale(.9);opacity:1}27%{transform:scale(.3) rotate(80deg);opacity:0}66%{transform:scale(.3) rotate(-60deg);opacity:0}80%{transform:scale(1.14);opacity:1}91%{transform:scale(.97)}',
           pa: '0%,18%{transform:scale(.3);opacity:0}34%{transform:scale(1.16);opacity:1}44%{transform:scale(.94);opacity:1}54%,60%{transform:none;opacity:1}68%,100%{transform:scale(.3);opacity:0}',
           rp: '0%{opacity:0;transform:scale(.95)}15%{opacity:.9}100%{opacity:0;transform:scale(1.22)}',
           shd: '0%,100%{transform:none}20%{transform:scaleX(.92)}32%{transform:scaleX(1.06)}70%{transform:scaleX(.95)}' },
      snd: [['.bt@20', 'click', .7, 1], ['.pa@34', 'pop', 600, .35], ['.bt@70', 'click', .45, .9], ['.pl@80', 'pop', 500, .35]] },

    // ---------------------------------------------------------------- headphones
    { n: 'headphones', t: 'audio music listen sound earphones headset', cat: 'Media', h: 185,
      s: `${SHADOW(32, 59, 19)}<g class="w1"><path d="M5.5 37.5q-3 5.5 0 11" stroke="url(#b)" stroke-width="2.4" stroke-linecap="round"/><path d="M2 34.5q-4 8.5 0 17" stroke="url(#b)" stroke-width="2" stroke-linecap="round" opacity=".6"/></g><g class="w2"><path d="M58.5 37.5q3 5.5 0 11" stroke="url(#b)" stroke-width="2.4" stroke-linecap="round"/><path d="M62 34.5q4 8.5 0 17" stroke="url(#b)" stroke-width="2" stroke-linecap="round" opacity=".6"/></g><g class="hp"><path d="M14 33V28a18 18 0 0 1 36 0v5" stroke="url(#q)" stroke-width="6" stroke-linecap="round"/><path d="M15.6 24.5a16.4 16.4 0 0 1 10-11.6" stroke="#fff" stroke-width="1.3" stroke-linecap="round" opacity=".55"/>${M(RR(11.6, 25.5, 4.8, 9, 2.4), 'm')}${M(RR(47.6, 25.5, 4.8, 9, 2.4), 'm')}<g class="cl">${M(RR(17, 33, 7, 19, 3.5), 'q')}${M(RR(7, 31, 13, 23, 6.5))}${SPEC(10.6, 37, 1.3, 4, 0, .75)}${M(C(13.5, 42.5, 3), 'mr')}</g><g class="cr">${M(RR(40, 33, 7, 19, 3.5), 'q')}${M(RR(44, 31, 13, 23, 6.5))}${SPEC(47.6, 37, 1.3, 4, 0, .6)}${M(C(50.5, 42.5, 3), 'mr')}</g></g>`,
      b: [['.hp', 'transform-origin:50% 100%'], ['.cl', 'transform-origin:100% 50%'], ['.cr', 'transform-origin:0% 50%'], ['.w1,.w2', 'opacity:0'], ['.w1', 'transform-origin:100% 50%'], ['.w2', 'transform-origin:0% 50%']],
      a: [['.hp', `@hp 1.2s ${EIO}`], ['.cl', `@cup 1.2s ${EIO}`], ['.cr', `@cup 1.2s ${EIO}`], ['.w1', `@wl .55s ${OUT} .44s`], ['.w2', `@wr .55s ${OUT} .44s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { hp: '0%,100%{transform:none}10%{transform:scale(1.05,.93)}24%{transform:translateY(-6px) scale(.96,1.05)}38%{transform:scale(1.07,.92)}50%{transform:translateY(-3.5px) scale(.98,1.03)}62%{transform:scale(1.05,.95)}76%{transform:translateY(-1px)}88%{transform:scale(1.01,.99)}',
           cup: '0%,30%,100%{transform:none}38%{transform:scale(1.08)}46%{transform:scale(.98)}62%{transform:scale(1.05)}70%{transform:none}',
           wl: '0%{opacity:0;transform:scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateX(-3px) scale(1.15)}',
           wr: '0%{opacity:0;transform:scale(.6)}20%{opacity:1}100%{opacity:0;transform:translateX(3px) scale(1.15)}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.06)}24%{transform:scaleX(.8);opacity:.7}38%{transform:scaleX(1.1);opacity:1}50%{transform:scaleX(.9)}62%{transform:scaleX(1.05)}' },
      snd: [['.hp@38', 'thud', 80, .8], ['.cl@38', 'pluck', 523.25, .4, 1], ['.hp@62', 'thud', 80, .5], ['.cl@62', 'pluck', 783.99, .35, 1]] },

    // ---------------------------------------------------------------- microphone
    { n: 'microphone', t: 'mic record voice audio podcast speak sing', cat: 'Media', h: 290,
      x: `<clipPath id="cp"><path d="${RR(21, 5, 22, 27, 11)}"/></clipPath>`,
      s: `${SHADOW(32, 59, 14)}<g class="w1"><path d="M15.5 9q-3.5 5 0 10" stroke="url(#b)" stroke-width="2.2" stroke-linecap="round"/><path d="M11 6q-6 8 0 16" stroke="url(#b)" stroke-width="1.9" stroke-linecap="round" opacity=".6"/></g><g class="w2"><path d="M48.5 9q3.5 5 0 10" stroke="url(#b)" stroke-width="2.2" stroke-linecap="round"/><path d="M53 6q6 8 0 16" stroke="url(#b)" stroke-width="1.9" stroke-linecap="round" opacity=".6"/></g><g class="st">${M(RR(19, 51, 26, 6, 3), 'q')}${M(RR(30, 38, 4, 14, 2), 'm')}<path d="M17.5 22v3a14.5 14.5 0 0 0 29 0v-3" stroke="url(#mx)" stroke-width="3.4" stroke-linecap="round"/>${SPEC(23, 52.5, 3, .8, 0, .4)}</g><g class="hd">${M(RR(24, 28, 16, 10, 4.5), 'q')}${M(RR(21, 5, 22, 27, 11), 'mr')}<g clip-path="url(#cp)" opacity=".32"><path d="M20 9h24M20 12.5h24M20 16h24M20 26h24M20 29.5h24M24.5 4v30M28 4v30M31.5 4v30M35 4v30M38.5 4v30" stroke="#2a2c33" stroke-width=".9"/></g>${M(RR(20, 19, 24, 5.5, 2.75))}${SPEC(26.5, 10.5, 3, 1.8, -40, .85)}${SPEC(24.5, 20.6, 2, .7, 0, .7)}</g>${M(C(17.5, 23.5, 2.6), 'mr')}${M(C(46.5, 23.5, 2.6), 'mr')}`,
      b: [['.hd,.st', 'transform-origin:50% 100%'], ['.w1,.w2', 'opacity:0'], ['.w1', 'transform-origin:100% 50%'], ['.w2', 'transform-origin:0% 50%']],
      a: [['.hd', `@hd 1.3s ${EIO}`], ['.st', `@st 1.3s ${EIO}`], ['.w1', `@wl .6s ${OUT} .64s`], ['.w2', `@wr .6s ${OUT} .7s`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { hd: '0%,100%{transform:none}8%{transform:translateY(-2px) scale(.98,1.02)}16%{transform:translateY(1.5px) scale(1.05,.94)}24%{transform:translateY(-1px)}32%{transform:translateY(1.5px) scale(1.05,.94)}40%{transform:translateY(-.5px)}52%{transform:scale(1.07)}62%{transform:scale(.97)}72%{transform:scale(1.03)}84%{transform:scale(.995)}',
           st: '0%,100%{transform:none}16%,32%{transform:scale(1.02,.97)}24%,40%{transform:none}',
           wl: '0%{opacity:0;transform:scale(.5)}20%{opacity:1}100%{opacity:0;transform:translateX(-3px) scale(1.15)}',
           wr: '0%{opacity:0;transform:scale(.5)}20%{opacity:1}100%{opacity:0;transform:translateX(3px) scale(1.15)}',
           shd: '0%,100%{transform:none}16%,32%{transform:scaleX(1.06)}52%{transform:scaleX(1.03)}' },
      snd: [['.hd@16', 'thud', 140, .45], ['.hd@16', 'tap', 1400, .25], ['.hd@32', 'thud', 140, .45], ['.hd@52', 'sweep', 523.25, 1046.5, .6, .25]] },

    // ---------------------------------------------------------------- video-camera
    { n: 'video-camera', t: 'video record film movie camcorder rec', cat: 'Media', h: 230, h2: 25,
      s: (() => {
        const holes = (cx, cy, r, hr) => { let o = ''; for (let k = 0; k < 3; k++) { const a = (-90 + k * 120) * Math.PI / 180; o += `<path d="${C(f(cx + Math.cos(a) * r), f(cy + Math.sin(a) * r), hr)}" fill="url(#k)"/>`; } return o; };
        return `${SHADOW(30, 58, 21)}<g class="cm">${M(C(17, 14, 8), 'mr')}${M(C(17, 14, 6.6), 'q')}<g class="r1">${holes(17, 14, 4.2, 2)}</g>${M(C(17, 14, 1.6), 'mr')}${M(C(34, 15, 6.5), 'mr')}${M(C(34, 15, 5.3), 'q')}<g class="r2">${holes(34, 15, 3.3, 1.6)}</g>${M(C(34, 15, 1.3), 'mr')}${SPEC(13.5, 10, 2, 1.1, -40, .9)}${SPEC(31.5, 11.5, 1.6, .9, -40, .9)}${M(RR(19, 46, 12, 7, 2.5), 'q')}${M('M43 28 55.6 22.2c1.2-.6 2.4.3 2.4 1.6v24.4c0 1.3-1.2 2.2-2.4 1.6L43 44z', 'q')}${M(RR(3.5, 27, 6, 11, 2.5), 'q')}${M(RR(6, 21, 38, 27, 8))}${M(RR(40.5, 26.5, 5.5, 19, 2.75), 'm')}<path d="M11 42h29" stroke="#000" stroke-opacity=".12" stroke-width="1.2" stroke-linecap="round"/>${M(C(12, 28, 2.4), 'c')}<g class="lt"><path d="${C(12, 28, 3.4)}" style="fill:oklch(.72 .22 25)"/><path d="${C(11.3, 27.2, 1)}" fill="#fff"/></g>${SPEC(13, 24.5, 4, 1.2, 0, .7)}${SPEC(52, 27, 1, 2.5, -24, .4)}</g>`;
      })(),
      b: [['.cm', 'transform-origin:50% 100%'], ['.r1', 'transform-box:view-box;transform-origin:17px 14px'], ['.r2', 'transform-box:view-box;transform-origin:34px 15px'], ['.lt', 'opacity:0']],
      a: [['.cm', `@cm 1.4s ${EIO}`], ['.r1', `@r1 1.4s ${EIO}`], ['.r2', `@r2 1.4s ${EIO}`], ['.lt', '@lt 1.4s linear'], ['.sh', `@shd 1.4s ${EIO}`]],
      k: { cm: '0%,100%{transform:none}10%{transform:scale(1.04,.94)}20%{transform:translateY(-2px) scale(.98,1.03)}28%{transform:none}34%{transform:translateX(.5px)}40%{transform:translateX(-.5px)}46%{transform:translateX(.5px)}52%{transform:translateX(-.4px)}58%{transform:translateX(.3px)}64%{transform:none}86%{transform:scale(1.02,.98)}',
           r1: '0%{transform:none}12%{transform:rotate(-30deg)}88%,100%{transform:rotate(480deg)}',
           r2: '0%{transform:none}12%{transform:rotate(-30deg)}88%,100%{transform:rotate(600deg)}',
           lt: '0%,20%{opacity:0}24%{opacity:1}40%{opacity:.2}50%{opacity:1}66%{opacity:.2}76%,88%{opacity:1}100%{opacity:0}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.05)}20%{transform:scaleX(.92)}86%{transform:scaleX(1.03)}' },
      snd: [['.cm@10', 'click', .45, 1], ['.r1@14', 'rumble', .85, .25], ['.lt@24', 'beep', 1568, .6, .12], ['.r1@88', 'click', .35, .8]] },

    // ---------------------------------------------------------------- clapperboard
    { n: 'clapperboard', t: 'film movie cinema action scene take slate clapper', cat: 'Media', h: 48,
      x: (() => {
        return `<clipPath id="cp"><path d="${RR(8, 14, 48, 8, 2)}"/></clipPath><clipPath id="cp2"><path d="${RR(8, 22.5, 48, 8, 2)}"/></clipPath>`;
      })(),
      s: (() => {
        const stripes = (y, dir) => { let o = ''; for (let x = 2; x < 60; x += 11) o += dir > 0 ? `<path d="M${x + 5.5} ${y}h5.5l-5.5 8h-5.5z" fill="url(#q)"/>` : `<path d="M${x} ${y}h5.5l5.5 8h-5.5z" fill="url(#q)"/>`; return o; };
        const stick = (y, cp, dir) => `<path d="${RR(8, y, 48, 8, 2)}" fill="url(#b)"/><g clip-path="url(#${cp})">${stripes(y, dir)}</g><path d="${RR(8, y, 48, 8, 2)}" fill="url(#s)"/><path d="${RR(8, y, 48, 8, 2)}" stroke="url(#r)" stroke-width="1"/>`;
        return `${SHADOW(32, 59, 21)}<g class="fx"><path d="M46 9.5l1.2-4M51.5 11l3-3.2M55.5 15.5l4-1.6" stroke="url(#b)" stroke-width="2" stroke-linecap="round"/></g><g class="bd">${M(RR(8, 28.5, 48, 28.5, 5), 'q')}<path d="M14 37h36M14 44.5h15M35 44.5h15M14 51.5h36" stroke="#fff" stroke-opacity=".32" stroke-width="1.4" stroke-linecap="round"/>${SPEC(14.5, 33, 4, .9, 0, .35)}${stick(22.5, 'cp2', 1)}<g class="tp">${stick(14, 'cp', -1)}${SPEC(14, 16, 3, .9, 0, .7)}</g>${M(C(10.5, 22.2, 2.7), 'mr')}</g>`;
      })(),
      b: [['.bd', 'transform-origin:50% 100%'], ['.tp', 'transform-origin:0% 100%'], ['.fx', 'opacity:0;transform-origin:0% 100%']],
      a: [['.tp', `@tp 1.1s ${EIO}`], ['.bd', `@bd 1.1s ${EIO}`], ['.fx', '@fx 1.1s linear'], ['.sh', `@shd 1.1s ${EIO}`]],
      k: { tp: '0%,100%{transform:none}10%{transform:rotate(-3deg)}34%{transform:rotate(-17deg)}44%{transform:rotate(-18deg);animation-timing-function:cubic-bezier(.7,0,1,.6)}52%{transform:rotate(1.5deg)}60%{transform:rotate(-3deg)}70%{transform:rotate(.8deg)}80%{transform:none}',
           bd: '0%,100%{transform:none}10%{transform:scale(.98,1.02)}44%{transform:translateY(-1px) scale(.99,1.01);animation-timing-function:cubic-bezier(.7,0,1,.6)}53%{transform:scale(1.06,.92)}63%{transform:scale(.98,1.03)}74%{transform:scale(1.01,.99)}',
           fx: '0%,50%{opacity:0;transform:scale(.5)}55%{opacity:1;transform:none}76%,100%{opacity:0;transform:scale(1.25)}',
           shd: '0%,100%{transform:none}44%{transform:scaleX(.96)}53%{transform:scaleX(1.08)}' },
      snd: [['.tp@10', 'wood', 900, .25], ['.tp@52', 'wood', 600, .85], ['.tp@52', 'thud', 120, .45], ['.tp@60', 'wood', 1000, .3], ['.tp@70', 'wood', 1100, .25]] },

    // ---------------------------------------------------------------- picture
    { n: 'picture', t: 'image photo gallery frame landscape media', cat: 'Media', h: 140, h2: 205,
      x: `<clipPath id="cp"><path d="${RR(13, 16, 38, 30, 3.5)}"/></clipPath><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:oklch(.78 .11 var(--h2))"/><stop offset="1" style="stop-color:oklch(.95 .04 var(--h2))"/></linearGradient><radialGradient id="sun" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#fffbe6"/><stop offset=".5" style="stop-color:oklch(.9 .15 88)"/><stop offset="1" style="stop-color:oklch(.78 .17 65)"/></radialGradient>`,
      s: `${SHADOW(32, 58, 21)}<g class="sp"><path d="${SPARK(53, 9, 4)}" fill="url(#w)"/></g><g class="pf">${M(RR(5, 8, 54, 46, 8), 'o')}${M(RR(9.5, 12.5, 45, 37, 5), 'w')}<g clip-path="url(#cp)"><path d="${RR(12, 15, 40, 32, 0)}" fill="url(#sky)"/><g class="sn"><path d="${C(41, 24, 4.6)}" fill="url(#sun)"/></g><g class="h1"><path d="M10 50V44L21.5 30.5Q23.5 28 25.5 30.5L35 42 42.5 35.5Q44.5 33.8 46.5 35.5L56 44V50z" fill="url(#d)"/></g><g class="h2"><path d="M10 50V41Q22 32.5 33 39.5T56 40.5V50z" fill="url(#b)"/><path d="M14 38.6Q22 34 29 36.6" stroke="#fff" stroke-opacity=".5" stroke-width="1.2" stroke-linecap="round"/></g><path class="gl" d="M14 50 30 12h6L20 50z" fill="#fff" opacity=".35"/></g><path d="${RR(13, 16, 38, 30, 3.5)}" stroke="#000" stroke-opacity=".12" stroke-width="1"/>${SPEC(12, 11.5, 4.5, 1.2, -8, .65)}${SPEC(39.5, 22.5, 1.3, .9, -30, .8)}</g>`,
      b: [['.pf', 'transform-origin:50% 100%'], ['.sp', 'opacity:0'], ['.gl', 'transform:translateX(-30px)']],
      a: [['.pf', `@pf 1.2s ${EIO}`], ['.h1', `@h1 1.2s ${EIO}`], ['.h2', `@h2 1.2s ${EIO}`], ['.sn', `@sn 1.2s ${EIO}`], ['.gl', `@gl .6s ${OUT} .55s`], ['.sp', `@sp .6s ${OUT} .6s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { pf: '0%,100%{transform:none}12%{transform:scale(1.05,.92)}32%{transform:translateY(-8px) scale(.97,1.04) rotate(-3deg)}50%{transform:scale(1.07,.92)}62%{transform:translateY(-1.5px) scale(.99,1.02)}74%{transform:scale(1.02,.98)}86%{transform:none}',
           h1: '0%,100%{transform:none}12%{transform:translateY(-1px)}32%{transform:translateY(3px)}54%{transform:translateY(-1.5px)}68%{transform:translateY(.6px)}',
           h2: '0%,100%{transform:none}12%{transform:translateY(-1.5px)}34%{transform:translateY(6px)}56%{transform:translateY(-2.5px)}70%{transform:translateY(1px)}',
           sn: '0%,100%{transform:none}32%{transform:translateY(5px) scale(.8)}54%{transform:translateY(-2px) scale(1.18)}68%{transform:scale(.96)}80%{transform:none}',
           gl: '0%{transform:translateX(-30px)}100%{transform:translateX(34px)}',
           sp: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(1.06)}32%{transform:scaleX(.8);opacity:.6}50%{transform:scaleX(1.1);opacity:1}62%{transform:scaleX(.96)}' },
      snd: [['.pf@12', 'wood', 800, .3], ['.pf@50', 'wood', 500, .7], ['.sn@54', 'pop', 600, .45], ['.sp@40', 'glass', 2637, .3, .8]] },

    // ---------------------------------------------------------------- speaker
    { n: 'speaker', t: 'sound audio volume loud bass woofer music', cat: 'Media', h: 95,
      s: `${SHADOW(32, 59, 18)}<g class="r1"><path d="M18.07 28.25A17 17 0 0 0 18.07 47.75M45.93 28.25A17 17 0 0 1 45.93 47.75" stroke="url(#b)" stroke-width="2.6" stroke-linecap="round"/></g><g class="r2"><path d="M18.07 28.25A17 17 0 0 0 18.07 47.75M45.93 28.25A17 17 0 0 1 45.93 47.75" stroke="url(#b)" stroke-width="2.2" stroke-linecap="round"/></g><g class="cb">${M(RR(13, 5, 38, 51, 8), 'q')}${SPEC(18.5, 10, 3.6, 1, 0, .45)}${M(C(32, 17, 6.5), 'mr')}${M(C(32, 17, 4), 'q')}${SPEC(30.6, 15.6, 1.3, .8, -30, .85)}${M(C(32, 38, 14), 'mr')}<g class="cn"><path d="${C(32, 38, 11.6)}" fill="url(#q)"/>${M(C(32, 38, 10.2))}<path d="${C(32, 38, 7)}" stroke="#000" stroke-opacity=".1" stroke-width="1"/>${M(C(32, 38, 4.4), 'd')}${SPEC(30.3, 36.3, 1.6, 1, -35, .9)}${SPEC(26, 32, 3, 1.3, -45, .55)}</g>${M(C(17.5, 51.5, 1.2), 'mr')}${M(C(46.5, 51.5, 1.2), 'mr')}</g>`,
      b: [['.cb', 'transform-origin:50% 100%'], ['.r1,.r2', 'opacity:0;transform-box:view-box;transform-origin:32px 38px']],
      a: [['.cn', `@cn 1.2s ${EIO}`], ['.cb', `@cb 1.2s ${EIO}`], ['.r1', `@ring .7s ${OUT} .22s`], ['.r2', `@ring .7s ${OUT} .5s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { cn: '0%,100%{transform:none}10%{transform:scale(.88)}20%{transform:scale(1.13)}32%{transform:scale(.93)}44%{transform:scale(1.1)}55%{transform:scale(.96)}66%{transform:scale(1.04)}78%{transform:scale(.99)}',
           cb: '0%,100%{transform:none}10%{transform:scale(.99,1.01)}20%{transform:scale(1.03,.96)}32%{transform:none}44%{transform:scale(1.02,.97)}56%{transform:none}',
           ring: '0%{opacity:0;transform:scale(.9)}15%{opacity:1}100%{opacity:0;transform:scale(1.62)}',
           shd: '0%,100%{transform:none}20%{transform:scaleX(1.06)}44%{transform:scaleX(1.04)}' },
      snd: [['.cn@20', 'thud', 70, .9], ['.cn@44', 'thud', 70, .5], ['.cn@66', 'thud', 70, .3]] },

    // ---------------------------------------------------------------- vinyl
    { n: 'vinyl', t: 'record turntable music album disc lp dj', cat: 'Media', h: 330, h2: 48,
      s: `${SHADOW(30, 59, 20)}${M(C(28, 33, 22), 'q')}<path d="${C(28, 33, 19)} ${C(28, 33, 16)} ${C(28, 33, 13)} ${C(28, 33, 10.5)}" stroke="#fff" stroke-opacity=".09" stroke-width=".8"/><path d="M14.5 21.5A18 18 0 0 1 24 15.4" stroke="#fff" stroke-opacity=".4" stroke-width="2.2" stroke-linecap="round"/><path d="M41.5 44.5A18 18 0 0 1 32 50.6" stroke="#fff" stroke-opacity=".18" stroke-width="2.2" stroke-linecap="round"/>${M(C(28, 33, 8))}<g class="dk"><path d="${CAPS(23.5, 29, 32.5, 29, 1)}" fill="#fff" opacity=".75"/><path d="${CAPS(25, 37.5, 31, 37.5, .8)}" fill="#fff" opacity=".55"/><path d="${C(33, 33.5, 1)}" style="fill:oklch(.45 .15 var(--h))"/></g>${M(C(28, 33, 1.7), 'mr')}${SPEC(24.5, 29.8, 1.6, .8, -35, .5)}<g class="ta">${M(C(52.5, 12, 6), 'mr')}<path d="M52.5 12 49.5 36.5 45 41" stroke="#4a4e57" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M52.5 12 49.5 36.5 45 41" stroke="url(#mx)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>${M(C(52.5, 12, 3), 'q')}${SPEC(50.6, 9.8, 1.6, .9, -40, .9)}${M(CAPS(42.6, 41, 46.6, 45, 2.6), 'c')}</g>`,
      b: [['.dk', 'transform-box:view-box;transform-origin:28px 33px'], ['.ta', 'transform-box:view-box;transform-origin:52.5px 12px']],
      a: [['.dk', `@spin 1.4s ${EIO}`], ['.ta', `@arm 1.4s ${EIO}`], ['.sh', `@shd 1.4s ${EIO}`]],
      k: { spin: '0%{transform:none}12%{transform:rotate(-20deg)}100%{transform:rotate(720deg)}',
           arm: '0%,100%{transform:none}10%{transform:rotate(-3deg)}26%{transform:rotate(-16deg) scale(1.05)}36%{transform:rotate(-16deg) scale(1.06)}48%{transform:rotate(1.5deg) scale(.99);animation-timing-function:ease-out}56%{transform:rotate(-1deg)}64%{transform:rotate(.4deg)}74%{transform:none}',
           shd: '0%,100%{transform:none}26%,36%{transform:translateX(1.5px) scaleX(1.03)}' },
      snd: [['.ta@10', 'click', .3, .9], ['.ta@48', 'tap', 2200, .35], ['.ta@48', 'crackle', .6], ['.dk@58', 'pluck', 523.25, .6, 1.4], ['.dk@72', 'pluck', 659.25, .4, 1.4]] },

    // ---------------------------------------------------------------- radio
    { n: 'radio', t: 'fm am tune broadcast station retro transistor', cat: 'Media', h: 25, h2: 48,
      s: (() => {
        let dots = '';
        for (let y = 28; y <= 45; y += 4.2) for (let x = 15; x <= 31; x += 4) dots += `<path d="${C(x, f(y), .95)}"/>`;
        return `${SHADOW(32, 59, 23)}<path d="M17 19v-3.5a5.5 5.5 0 0 1 5.5-5.5h19a5.5 5.5 0 0 1 5.5 5.5V19" stroke="url(#mx)" stroke-width="3.4" stroke-linecap="round"/><g class="bd"><g class="an"><path d="M49 19 56.5 5.5" stroke="url(#mx)" stroke-width="2" stroke-linecap="round"/>${M(C(56.6, 5.2, 2), 'mr')}</g>${M(RR(11, 52, 8, 5, 2), 'q')}${M(RR(45, 52, 8, 5, 2), 'q')}${M(RR(6, 18, 52, 37, 9))}${SPEC(12, 22.5, 5, 1.4, 0, .75)}${SPEC(9.5, 34, 1.2, 5, 0, .45)}<g class="gr">${M(RR(11, 24, 24, 25, 6), 'q')}<g fill="#fff" opacity=".2">${dots}</g></g>${M(RR(38.5, 24, 15, 10, 3), 'p')}<path d="M41 31.5v-2M44 31.5v-1M47 31.5v-2M50 31.5v-1" stroke="#7a6f60" stroke-width=".8" stroke-linecap="round"/><g class="nd"><path d="M45.5 25.6v6.8" style="stroke:oklch(.58 .22 25)" stroke-width="1.5" stroke-linecap="round"/></g><g class="kn">${M(C(46, 43.5, 5.5), 'mr')}<path d="M46 43.5v-4" stroke="#3a3d44" stroke-width="1.5" stroke-linecap="round"/></g></g>`;
      })(),
      b: [['.bd', 'transform-origin:50% 100%'], ['.an', 'transform-origin:0% 100%']],
      a: [['.kn', `@kn 1.3s ${EIO}`], ['.nd', `@nd 1.3s ${EIO}`], ['.bd', `@bd 1.3s ${EIO}`], ['.gr', `@gr 1.3s ${EIO}`], ['.an', `@an 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { kn: '0%{transform:none}10%{transform:rotate(-30deg)}44%{transform:rotate(385deg)}54%{transform:rotate(352deg)}64%{transform:rotate(362deg)}74%,100%{transform:rotate(360deg)}',
           nd: '0%,100%{transform:none}10%{transform:translateX(1px)}30%{transform:translateX(-4.5px)}44%{transform:translateX(5px)}54%{transform:translateX(-1.2px)}64%{transform:translateX(.5px)}74%{transform:none}',
           bd: '0%,100%{transform:none}10%{transform:scale(1.02,.97)}20%{transform:none}56%{transform:scale(1.05,.94)}66%{transform:translateY(-1.5px) scale(.98,1.03)}76%{transform:scale(1.03,.97)}86%{transform:none}',
           gr: '0%,50%,100%{transform:none}56%{transform:scale(1.05)}64%{transform:scale(.98)}76%{transform:scale(1.04)}84%{transform:none}',
           an: '0%,100%{transform:none}10%{transform:rotate(4deg)}20%,54%{transform:rotate(0)}64%{transform:rotate(-12deg)}74%{transform:rotate(8deg)}84%{transform:rotate(-3deg)}93%{transform:rotate(1deg)}',
           shd: '0%,100%{transform:none}56%{transform:scaleX(1.05)}66%{transform:scaleX(.95)}76%{transform:scaleX(1.03)}' },
      snd: [['.kn@10', 'click', .4, .9], ['.kn@14', 'static', .45, .3], ['.kn@44', 'click', .3, 1.2], ['.bd@56', 'beep', 1046.5, .6, .15], ['.bd@76', 'beep', 1318.5, .35, .1]] },

    // ---------------------------------------------------------------- gamepad
    { n: 'gamepad', t: 'game controller joystick play gaming console', cat: 'Media', h: 262, h2: 48,
      s: (() => {
        const body = SCL('M18 18L46 18C54 18 58 23 59 30L62 45C63 51 57 55 53 51L47 45L17 45L11 51C7 55 1 51 2 45L5 30C6 23 10 18 18 18Z', .9, 32, 36);
        const dpad = 'M17.5 28a1 1 0 0 1 1-1h1a1 1 0 0 1 1 1v3.5H24a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-3.5V38a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1v-3.5H14a1 1 0 0 1-1-1v-1a1 1 0 0 1 1-1h3.5z';
        return `${SHADOW(32, 58, 22)}<g class="gp">${M(RR(11, 17, 13, 6, 3), 'q')}${M(RR(40, 17, 13, 6, 3), 'q')}${M(body)}${SPEC(14, 25, 4.5, 1.4, -25, .75)}${SPEC(8.6, 36, 1, 3.6, 12, .45)}<g class="dp"><path d="${dpad}" fill="url(#q)" stroke="url(#q)" stroke-width="1.4" stroke-linejoin="round"/><path d="${dpad}" fill="url(#s)"/></g><g class="b1">${M(C(45, 28.5, 2.5), 'c')}</g>${M(C(49.5, 33, 2.5), 'w')}<g class="b2">${M(C(45, 37.5, 2.5), 'c')}</g>${M(C(40.5, 33, 2.5), 'w')}${M(C(25.5, 40.5, 3.4), 'mr')}${M(C(25.5, 40.5, 2.2), 'q')}${M(C(38.5, 40.5, 3.4), 'mr')}${M(C(38.5, 40.5, 2.2), 'q')}${M(RR(27.5, 27.5, 3.4, 2, 1), 'k')}${M(RR(33, 27.5, 3.4, 2, 1), 'k')}</g>`;
      })(),
      b: [['.gp', 'transform-origin:50% 60%']],
      a: [['.gp', `@gp 1.2s ${EIO}`], ['.b1', `@pr .25s ${EIO} .26s`], ['.dp', `@pr .25s ${EIO} .36s`], ['.b2', `@pr .25s ${EIO} .46s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { gp: '0%,100%{transform:none}10%{transform:rotate(4deg) scale(.96)}24%{transform:translateY(-3px) rotate(-7deg)}34%{transform:translateY(-2px) rotate(5deg)}42%{transform:translateY(-1px) rotate(-4deg)}50%{transform:rotate(3deg)}58%{transform:rotate(-2deg)}68%{transform:scale(1.05,.95)}80%{transform:scale(.99,1.01)}',
           pr: '0%,100%{transform:none}40%{transform:scale(.72)}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.04)}24%{transform:translateX(-2px) scaleX(.9)}34%{transform:translateX(2px) scaleX(.92)}68%{transform:scaleX(1.06)}' },
      snd: [['.b1@40', 'click', .45, 1.1], ['.dp@40', 'click', .4, .9], ['.b2@40', 'click', .45, 1.2], ['.gp@68', 'beep', 1046.5, .6, .08], ['.gp@80', 'beep', 1568, .4, .1]] },

    // ---------------------------------------------------------------- guitar
    { n: 'guitar', t: 'acoustic music instrument strum song band', cat: 'Media', h: 15, h2: 48,
      s: (() => {
        const { body, poly, pt, line, T } = G;
        const hole = pt(0, -5), br = poly([[-5.5, 11.5], [5.5, 11.5], [5.5, 14], [-5.5, 14]]);
        const neck = poly([[-2.5, -11], [2.5, -11], [2.5, -31], [-2.5, -31]]);
        const head = poly([[-3, -30.5], [3, -30.5], [4, -39.5], [-4, -39.5]]);
        let pegs = ''; for (const y of [-33, -37]) for (const s of [-1, 1]) { const p = pt(s * 5, y); pegs += M(C(p[0], p[1], 1.4), 'mr'); }
        let frets = ''; for (const y of [-14.5, -18, -21.5, -24.5, -27.5]) frets += line(-2.5, y, 2.5, y);
        let strings = ''; for (const x of [-1.3, 0, 1.3]) strings += line(x, 12.8, x, -30.5);
        const sp1 = pt(-6.5, 3), sp2 = pt(-4.5, -10);
        return `${SHADOW(24, 59, 15)}<g class="n1">${M(C(14, 18, 2.3), 'c')}<path d="M16 18V10.5l3 1.4" style="stroke:oklch(.7 .16 var(--h2))" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></g><g class="n2">${M(C(9, 27, 1.9), 'c')}<path d="M10.7 27v-6" style="stroke:oklch(.7 .16 var(--h2))" stroke-width="1.3" stroke-linecap="round"/></g><g class="gt">${pegs}${M(head, 'o')}${M(body, 'd')}${SPEC(sp1[0], sp1[1], 3.8, 1.6, -50, .7)}${SPEC(sp2[0], sp2[1], 2.4, 1, -50, .6)}${M(C(hole[0], hole[1], 4.7), 'mr')}<path d="${C(hole[0], hole[1], 3.6)}" fill="url(#q)"/>${M(neck, 'q')}<path d="${frets}" stroke="url(#mx)" stroke-width=".8"/>${M(br, 'q')}<g class="sg"><path d="${strings}" stroke="#fff" stroke-opacity=".85" stroke-width=".55"/></g>${(() => { const a = T(-3, -30.5), b = T(3, -30.5); return `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#f4efe4" stroke-width="1.1"/>`; })()}</g>`;
      })(),
      b: [['.gt', 'transform-origin:30% 85%'], ['.n1,.n2', 'opacity:0']],
      a: [['.gt', `@gt 1.2s ${EIO}`], ['.sg', '@vib .55s linear .3s'], ['.n1', `@nt .75s ${OUT} .32s`], ['.n2', `@nt .75s ${OUT} .44s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { gt: '0%,100%{transform:none}12%{transform:rotate(-6deg) scale(.97)}26%{transform:rotate(5deg) scale(1.04,.97)}40%{transform:rotate(-3deg)}54%{transform:rotate(2deg)}68%{transform:rotate(-.8deg)}82%{transform:none}',
           vib: '0%,100%{transform:none}8%,40%,72%{transform:translate(.6px,-.5px)}16%,48%,80%{transform:translate(-.6px,.5px)}24%,56%{transform:translate(.45px,-.4px)}32%,64%{transform:translate(-.45px,.4px)}',
           nt: '0%{opacity:0;transform:translate(6px,10px) scale(.4)}25%{opacity:1}100%{opacity:0;transform:translate(-2px,-8px) scale(1.05) rotate(-12deg)}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(.94)}26%{transform:scaleX(1.06)}' },
      snd: [['.gt@26', 'pluck', 523.25, .7, 1.6], ['.gt@28', 'pluck', 659.25, .5, 1.5], ['.gt@30', 'pluck', 783.99, .45, 1.4], ['.gt@32', 'pluck', 1046.5, .4, 1.4]] },

    // ---------------------------------------------------------------- tv
    { n: 'tv', t: 'television screen retro watch show monitor', cat: 'Media', h: 165, h2: 200,
      x: `<clipPath id="cp"><path d="${RR(12.5, 24.5, 28, 21, 5)}"/></clipPath><radialGradient id="scr" cx=".42" cy=".42" r=".75"><stop offset="0" style="stop-color:oklch(.98 .04 var(--h2))"/><stop offset=".55" style="stop-color:oklch(.8 .13 var(--h2))"/><stop offset="1" style="stop-color:oklch(.55 .15 var(--h2))"/></radialGradient>`,
      s: `${SHADOW(32, 59, 22)}<g class="tv"><path d="M15 51.5 12.5 57M49 51.5 51.5 57" stroke="url(#q)" stroke-width="3.2" stroke-linecap="round"/><g class="an"><path d="M31 17.5 21 5.5M33 17.5 44.5 4.5" stroke="url(#mx)" stroke-width="1.8" stroke-linecap="round"/>${M(C(20.6, 5.2, 2), 'mr')}${M(C(44.8, 4.2, 2), 'mr')}${M('M25.5 18.5a6.5 5.5 0 0 1 13 0z', 'q')}</g>${M(RR(5, 17, 54, 36, 9))}${SPEC(10.5, 21, 4.5, 1.3, -6, .75)}${M(RR(9.5, 21.5, 34, 27, 7.5), 'q')}<g class="sc" clip-path="url(#cp)"><path d="${RR(12.5, 24.5, 28, 21, 5)}" fill="url(#scr)"/><path d="M12 27h30M12 30h30M12 33h30M12 36h30M12 39h30M12 42h30M12 45h30" stroke="#003" stroke-opacity=".08" stroke-width="1"/></g><g class="ln"><path d="${RR(12.5, 34.2, 28, 1.6, .8)}" fill="#fff"/></g>${SPEC(17.5, 27.5, 3.6, 1.3, -30, .7)}${M(C(51, 29, 3.6), 'mr')}<path d="M51 29l1.8-2.2" stroke="#3a3d44" stroke-width="1.2" stroke-linecap="round"/>${M(C(51, 39, 3.6), 'mr')}<path d="M51 39l-2-1.8" stroke="#3a3d44" stroke-width="1.2" stroke-linecap="round"/><path d="M47.5 45.5h7M47.5 48.5h7" stroke="url(#q)" stroke-width="1.5" stroke-linecap="round"/></g>`,
      b: [['.tv', 'transform-origin:50% 100%'], ['.an', 'transform-origin:50% 100%'], ['.ln', 'opacity:0']],
      a: [['.tv', `@tv 1.3s ${EIO}`], ['.sc', '@sc 1.3s linear'], ['.ln', '@ln 1.3s linear'], ['.an', `@an 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { tv: '0%,100%{transform:none}8%{transform:scale(1.03,.95)}18%{transform:none}36%{transform:translateY(-2.5px) scale(.98,1.03)}48%{transform:scale(1.04,.96)}60%{transform:scale(.99,1.01)}72%{transform:none}',
           sc: '0%,100%{transform:none;opacity:1}8%{transform:scale(1,.06);opacity:1}14%{transform:scale(.05,.05);opacity:.8}17%,30%{transform:scale(.05,.05);opacity:0}36%{transform:scale(1,.06);opacity:1}42%{transform:scale(1,1.06);opacity:1;filter:brightness(1.5)}48%{transform:none;opacity:.45}52%{opacity:1;filter:brightness(1.2)}57%{opacity:.6}62%{opacity:1;filter:none}',
           ln: '0%,30%{opacity:0;transform:scaleX(.1)}34%{opacity:1;transform:none}42%,100%{opacity:0;transform:none}',
           an: '0%,100%{transform:none}8%{transform:rotate(3deg)}36%{transform:rotate(-7deg)}50%{transform:rotate(6deg)}63%{transform:rotate(-3deg)}76%{transform:rotate(1deg)}',
           shd: '0%,100%{transform:none}8%{transform:scaleX(1.05)}36%{transform:scaleX(.92)}48%{transform:scaleX(1.05)}' },
      snd: [['.tv@8', 'click', .6, 1], ['.sc@36', 'static', .25, .35], ['.sc@42', 'beep', 1568, .45, .1], ['.tv@48', 'thud', 110, .35]] },
  ]);
})();
