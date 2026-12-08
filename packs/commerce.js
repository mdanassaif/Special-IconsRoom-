/* IconsRoom v2 — Commerce pack. Original 3D objects drawn for this project. */
(() => {
  const { C, RR, SPARK, M, SPEC, SHADOW, star, EIO, OUT, f } = window.KI.h;

  // polygon path from points
  const P = (pts) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z';
  // rotate points around (cx, cy) by deg (geometry is baked, never a transform attribute)
  const rot = (pts, cx, cy, deg) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return pts.map(([x, y]) => [cx + (x - cx) * c - (y - cy) * s, cy + (x - cx) * s + (y - cy) * c]);
  };
  const rect = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  // a small gold coin that does not depend on the icon's hues
  const COIN = (cx, cy, r) => {
    const d = C(cx, cy, r);
    return `<path d="${C(cx + r * .12, cy + r * .14, r)}" style="fill:oklch(.62 .13 70)"/>` +
      `<path d="${d}" style="fill:oklch(.83 .15 86)"/><path d="${d}" fill="url(#s)"/><path d="${d}" stroke="url(#r)"/>` +
      `<path d="${C(cx, cy, f(r * .66))}" style="stroke:oklch(.66 .14 72)" stroke-width="1"/>` +
      SPEC(cx - r * .35, cy - r * .4, f(r * .32), f(r * .16), -40, .9);
  };

  window.KI.add([
    // ---------------------------------------------------------------- shopping bag
    { n: 'shopping-bag', t: 'shop bag buy purchase store retail checkout', cat: 'Commerce', h: 318, h2: 80,
      s: `${SHADOW(32, 59, 18)}<g class="bg"><path d="M28 24v-8a6 6 0 0 1 12 0v8" stroke-width="2.4" stroke-linecap="round" style="stroke:oklch(.55 .1 var(--h2))"/>${M('M14.5 22h35l3.4 30.4a4.6 4.6 0 0 1-4.6 5.1H15.7a4.6 4.6 0 0 1-4.6-5.1z')}<path d="M42.5 22h7l3.4 30.4a4.6 4.6 0 0 1-4.6 5.1h-3z" fill="url(#d)" opacity=".55"/>${M('M14.5 22h35l.75 6.6H13.75z', 'd')}${M(C(24, 25.3, 1.9), 'mr')}${M(C(40, 25.3, 1.9), 'mr')}${M(C(32, 42, 7), 'w')}<path d="${SPARK(32, 42, 4.2)}" fill="url(#c)"/>${SPEC(18.5, 36, 1.3, 6, 4, .55)}${SPEC(19, 24.6, 3.2, .9, 0, .7)}<g class="hb"><path d="M24 25.3V17a8 8 0 0 1 16 0v8.3" stroke-width="3" stroke-linecap="round" style="stroke:oklch(.8 .13 var(--h2))"/><path d="M23 18.5a8.6 8.6 0 0 1 5-8" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity=".8"/></g></g>`,
      b: [['.bg', 'transform-origin:50% 100%'], ['.hb', 'transform-origin:50% 100%']],
      a: [['.bg', `@hop 1.15s ${EIO}`], ['.hb', `@hnd 1.15s ${EIO}`], ['.sh', `@shd 1.15s ${EIO}`]],
      k: { hop: '0%,100%{transform:none}12%{transform:scale(1.08,.9)}34%{transform:translateY(-12px) scale(.95,1.06) rotate(-3deg)}54%{transform:translateY(0) scale(1.12,.88)}68%{transform:translateY(-3px) scale(.97,1.03)}82%{transform:scale(1.02,.98)}',
           hnd: '0%,100%{transform:none}12%{transform:rotate(5deg)}36%{transform:scaleY(.86) rotate(-14deg)}56%{transform:rotate(16deg)}70%{transform:rotate(-8deg)}84%{transform:rotate(3deg)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:scaleX(1.08)}34%{transform:scaleX(.6);opacity:.5}54%{transform:scaleX(1.15);opacity:1}68%{transform:scaleX(.92)}' },
      snd: [['.bg@12', 'crumple', .18], ['.bg@34', 'paper', .15, .3], ['.bg@54', 'thud', 120, .75], ['.bg@54', 'crumple', .14], ['.hb@70', 'tap', 2400, .25]] },

    // ---------------------------------------------------------------- cart
    { n: 'cart', t: 'shopping cart trolley basket checkout buy', cat: 'Commerce', h: 172, h2: 40,
      s: (() => {
        const wheel = (cx, cy, cls) => `<g class="${cls}">${M(C(cx, cy, 4.6), 'q')}${M(C(cx, cy, 2), 'mr')}<path d="M${cx} ${cy - 4.2}v2" stroke="#fff" stroke-opacity=".75" stroke-width="1.3" stroke-linecap="round"/></g>`;
        return `${SHADOW(32, 57, 19)}<g class="ct"><g class="it">${M(RR(21, 6, 13, 13, 2), 'c')}<path d="M27.5 6v13" style="stroke:oklch(.92 .06 var(--h2))" stroke-width="2"/>${SPEC(23.5, 9, 1.6, .8, 0, .8)}${M(C(42, 12.5, 6), 'w')}${M('M42 6.8c.6-2.4 2.6-3.6 4.8-3.4-.4 2.2-2.4 3.6-4.8 3.4z', 'd')}${SPEC(39.5, 10, 1.8, 1, -40, .9)}</g><path d="M23 40v8.5M46 40v8.5" stroke="url(#mx)" stroke-width="2.4" stroke-linecap="round"/>${M('M14 16.5h40.8a2 2 0 0 1 1.9 2.6l-4.3 14.8a3 3 0 0 1-2.9 2.2H19.7z')}<path d="M24 18.5l1.5 16M32 18.5v16M40 18.5l-1 16M48 18.5l-2 16M16 25.5h38.5" stroke="#fff" stroke-opacity=".38" stroke-width="1.5" stroke-linecap="round"/>${SPEC(18, 20, 1, 3.5, -16, .7)}<path d="M5.5 10.5h4.2c1.2 0 2.2.8 2.6 1.9L19.8 38a3 3 0 0 0 2.9 2.2h26.5" stroke="url(#mx)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${M(RR(3, 8.3, 7, 4.6, 2.3), 'd')}${wheel(23, 50.5, 'w1')}${wheel(46, 50.5, 'w2')}</g>`;
      })(),
      b: [['.ct', 'transform-origin:50% 100%'], ['.it', 'transform-origin:50% 100%']],
      a: [['.ct', `@roll 1.3s ${EIO}`], ['.w1', `@spin 1.3s ${EIO}`], ['.w2', `@spin 1.3s ${EIO}`], ['.it', `@jig 1.3s ${EIO}`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { roll: '0%,100%{transform:none;opacity:1}12%{transform:translateX(-3.5px) rotate(2deg)}36%{transform:translateX(30px) rotate(-3deg);opacity:0}37%{transform:translateX(-30px) rotate(-3deg);opacity:0}64%{transform:translateX(2.5px) rotate(-2.5deg);opacity:1}76%{transform:translateX(-1px) rotate(1.2deg)}88%{transform:rotate(-.4deg)}',
           spin: '0%{transform:none}12%{transform:rotate(-70deg)}64%{transform:rotate(700deg)}76%{transform:rotate(730deg)}100%{transform:rotate(720deg)}',
           jig: '0%,100%{transform:none}12%{transform:translateX(1.5px)}36%,37%{transform:translateX(-3px) rotate(-6deg)}64%{transform:translateX(1px) rotate(3deg)}72%{transform:translateY(-4px) rotate(5deg)}82%{transform:translateY(0) scale(1.04,.96)}90%{transform:rotate(-1deg)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:translateX(-3.5px)}36%{transform:translateX(30px);opacity:0}37%{transform:translateX(-30px);opacity:0}64%{transform:translateX(2.5px);opacity:1}76%{transform:translateX(-1px)}' },
      snd: [['.ct@12', 'click', .3, .8], ['.ct@14', 'rumble', .6, .3], ['.ct@64', 'clink', 2600, .6], ['.ct@64', 'thud', 140, .4], ['.it@82', 'clink', 3500, .35]] },

    // ---------------------------------------------------------------- credit card
    { n: 'credit-card', t: 'payment card bank debit pay checkout', cat: 'Commerce', h: 275, h2: 84,
      x: `<clipPath id="cp"><path d="${RR(6, 15, 52, 34, 6)}"/></clipPath>`,
      s: `<g class="sl"><path d="M1 23h7M3 31h6M1 39h7" stroke-width="2.2" stroke-linecap="round" style="stroke:oklch(.72 .14 var(--h))"/></g>${SHADOW(32, 57, 20)}<g class="cd"><path d="${RR(7.5, 16.5, 52, 34, 6)}" fill="url(#d)"/>${M(RR(6, 15, 52, 34, 6))}${M(RR(12, 22, 11, 8.5, 2.2), 'c')}<path d="M12 26.2h4M19 26.2h4M17.5 22v8.5" stroke-width=".9" style="stroke:oklch(.58 .12 var(--h2))"/>${M(RR(43, 21, 10, 6.5, 3.25), 'mr')}<path d="M12.5 37.5h37" stroke="#fff" stroke-opacity=".85" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="0 3.08 0 3.08 0 3.08 0 6"/><path d="M12.5 43.5h15" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>${SPEC(14, 18.8, 5, 1, 0, .7)}<g clip-path="url(#cp)"><path class="gl" d="M10 52 24 12h7L17 52z" fill="#fff" opacity=".5"/></g><g class="cs"><path d="${SPARK(21, 23.5, 5)}" fill="#fff"/></g></g>`,
      b: [['.cd', 'transform-box:view-box;transform-origin:32px 50px'], ['.gl', 'transform:translateX(-40px)'], ['.cs,.sl', 'opacity:0']],
      a: [['.cd', `@swipe 1.15s ${EIO}`], ['.sl', `@lines 1.15s ${EIO}`], ['.gl', `@gl .55s ${OUT} .4s`], ['.cs', `@tw .6s ${OUT} .5s`], ['.sh', `@shd 1.15s ${EIO}`]],
      k: { swipe: '0%,100%{transform:none}12%{transform:translate(-4px,1px) rotate(-6deg) scale(.97)}32%{transform:translate(9px,-2px) rotate(5deg) skewX(-9deg)}46%{transform:translate(7px,-1px) rotate(3deg)}62%{transform:translate(-2px,0) rotate(-2deg)}78%{transform:translateX(.8px) rotate(.8deg)}',
           lines: '0%,16%{opacity:0;transform:translateX(8px) scaleX(.3)}30%{opacity:1;transform:none}55%,100%{opacity:0;transform:translateX(-4px) scaleX(.5)}',
           gl: '0%{transform:translateX(-40px)}100%{transform:translateX(45px)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.2) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}',
           shd: '0%,100%{transform:none}12%{transform:translateX(-4px)}32%{transform:translateX(8px) scaleX(.95)}62%{transform:translateX(-2px)}' },
      snd: [['.cd@12', 'tap', 2200, .25], ['.cd@16', 'paper', .22, .35], ['.cd@46', 'beep', 1568, .6, .1], ['.cs@40', 'beep', 2093, .4, .12]] },

    // ---------------------------------------------------------------- wallet
    { n: 'wallet', t: 'money purse cash leather pay finance', cat: 'Commerce', h: 40, h2: 150,
      s: (() => {
        const n1 = rot(rect(12, 9, 30, 17), 27, 17.5, -8), n2 = rot(rect(19, 10, 30, 17), 34, 18.5, 6);
        return `${SHADOW(32, 59, 21)}<g class="wl">${M(RR(9, 18, 46, 10, 5), 'd')}<g class="nt">${M(P(n1), 'c')}${M(P(n2), 'c')}<path d="${C(34, 17, 3.6)}" style="fill:oklch(.6 .12 var(--h2))" opacity=".6"/><path d="${P(rot(rect(22, 12.5, 24, 12), 34, 18.5, 6))}" style="stroke:oklch(.62 .12 var(--h2))" stroke-width=".9" opacity=".7"/></g><g class="cn">${COIN(47.5, 17, 5.5)}</g>${M(RR(7, 22, 50, 34, 9))}<path d="${RR(10.5, 25.5, 43, 27, 6)}" style="stroke:oklch(.9 .07 var(--h))" stroke-width=".9" stroke-dasharray="2 1.6" opacity=".75"/>${M(RR(35, 31, 22, 15, 7.5), 'd')}${M(C(47.5, 38.5, 3.2), 'mr')}${SPEC(46.4, 37.3, 1, .6, -30, .9)}${SPEC(16, 27, 5, 1.3, -6, .7)}${SPEC(11.5, 36, 1, 4, 0, .45)}</g>`;
      })(),
      b: [['.wl', 'transform-origin:50% 100%'], ['.nt', 'transform-origin:50% 100%']],
      a: [['.wl', `@wl 1.25s ${EIO}`], ['.nt', `@nt 1.25s ${EIO}`], ['.cn', `@cn .95s ${EIO} .14s`], ['.sh', `@shd 1.25s ${EIO}`]],
      k: { wl: '0%,100%{transform:none}12%{transform:scale(1.06,.9)}28%{transform:translateY(-2px) scale(.97,1.04)}44%{transform:none}64%{transform:scale(1.04,.95)}78%{transform:scale(.99,1.01)}',
           nt: '0%,100%{transform:none}12%{transform:translateY(2px)}32%{transform:translateY(-9px) rotate(-5deg) scale(1.03)}48%{transform:translateY(-6px) rotate(4deg)}64%{transform:translateY(1px) rotate(-1.5deg)}78%{transform:rotate(.5deg)}',
           cn: '0%,100%{transform:none}14%{transform:translateY(-9px) scale(.2,1)}28%{transform:translateY(-16px) scale(-1,1)}42%{transform:translateY(-13px) scale(.2,1)}62%{transform:translateY(1px) scale(1.12,.88)}76%{transform:translateY(-1.5px)}88%{transform:none}',
           shd: '0%,100%{transform:none}12%{transform:scaleX(1.06)}28%{transform:scaleX(.95)}64%{transform:scaleX(1.05)}' },
      snd: [['.wl@12', 'tap', 1600, .3], ['.cn@28', 'clink', 3200, .35], ['.nt@32', 'paper', .2, .4], ['.cn@62', 'clink', 2600, .65], ['.wl@64', 'thud', 150, .4]] },

    // ---------------------------------------------------------------- coin
    { n: 'coin', t: 'money gold currency cash flip token', cat: 'Commerce', h: 82, h2: 70,
      x: `<clipPath id="cp"><path d="${C(32, 30, 22)}"/></clipPath>`,
      s: (() => {
        const p = star(32, 30, 9.5, 4.2), o = 'M' + p.map((q) => q.join(' ')).join('L') + 'Z';
        let dots = '';
        for (let k = 0; k < 30; k++) { const a = k / 30 * Math.PI * 2; dots += `M${f(32 + Math.cos(a) * 19.6)} ${f(30 + Math.sin(a) * 19.6)}h.01`; }
        return `${SHADOW(32, 59, 16)}<g class="s1"><path d="${SPARK(53, 9, 4.5)}" fill="url(#c)"/></g><g class="cn"><path d="${C(34, 32, 22)}" fill="url(#d)"/>${M(C(32, 30, 22))}<path d="${dots}" stroke="#fff" stroke-opacity=".55" stroke-width="1.5" stroke-linecap="round"/><path d="${C(32, 30, 16.5)}" fill="url(#b)"/><path d="${C(32, 30, 16.5)}" fill="url(#d)" opacity=".35"/><path d="${C(32, 30, 16.5)}" stroke="url(#du)" stroke-width="1.6"/><path d="M19.4 37.5a14.5 14.5 0 0 1 2.4-17.6" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-linecap="round"/><path d="${o}" stroke="url(#du)" stroke-width="2.2" stroke-linejoin="round" fill="url(#du)" opacity=".8"/><path d="${o}" fill="url(#bu)" opacity=".9"/><path d="${o}" fill="url(#s)"/>${SPEC(21.5, 16.5, 6, 2.4, -40, .85)}${SPEC(16, 31, 1.2, 4.5, 0, .5)}<g clip-path="url(#cp)"><path class="gl" d="M14 56 34 4h6L20 56z" fill="#fff" opacity=".55"/></g></g>`;
      })(),
      b: [['.cn', 'transform-box:view-box;transform-origin:32px 52px'], ['.gl', 'transform:translateX(-40px)'], ['.s1', 'opacity:0']],
      a: [['.cn', `@flip 1.1s ${EIO}`], ['.sh', `@shd 1.1s ${EIO}`], ['.gl', `@gl .5s ${OUT} .7s`], ['.s1', `@tw .6s ${OUT} .66s`]],
      k: { flip: '0%,100%{transform:none}12%{transform:translateY(1px) scale(1.08,.9)}24%{transform:translateY(-11px) scale(.35,1.05)}34%{transform:translateY(-17px) scale(-1,1)}44%{transform:translateY(-15px) scale(-.25,1)}54%{transform:translateY(-6px) scale(.85,1.02)}62%{transform:translateY(0) scale(1.1,.9)}72%{transform:translateY(-2px) scale(.98,1.02)}84%{transform:scale(1.01,.99)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:scaleX(1.08)}34%{transform:scaleX(.55);opacity:.5}62%{transform:scaleX(1.12);opacity:1}72%{transform:scaleX(.95)}',
           gl: '0%{transform:translateX(-40px)}100%{transform:translateX(40px)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}' },
      snd: [['.cn@12', 'tap', 2600, .3], ['.cn@34', 'clink', 4200, .3], ['.cn@62', 'clink', 2800, .75], ['.cn@62', 'thud', 140, .4], ['.s1@40', 'glass', 2637, .3, .9]] },

    // ---------------------------------------------------------------- piggy bank
    { n: 'piggy-bank', t: 'savings money pig bank deposit save', cat: 'Commerce', h: 352, h2: 84,
      s: `${SHADOW(31, 59, 19)}<g class="cn">${COIN(30, 9.5, 6.5)}</g><g class="pg">${M(RR(21.5, 44, 6, 10, 3), 'd')}${M(RR(40.5, 44, 6, 10, 3), 'd')}${M(RR(15, 45, 7.5, 11, 3.5), 'd')}${M(RR(35, 45, 7.5, 11, 3.5), 'd')}<path d="M10 34.5c-3.2.2-4.8-2-3.6-3.6 1.2-1.6 3.6-.4 2.6 1.8" stroke-width="1.7" stroke-linecap="round" style="stroke:oklch(.64 .14 var(--h))"/>${M('M9 36a21 16 0 1 0 42 0a21 16 0 1 0 -42 0z')}${M('M36.5 22.8c-.4-4.2 1-8.6 3.9-10.2 1-.5 2.1 0 2.5 1l3.5 7.4z', 'd')}${M(RR(47, 30, 9, 11, 4.5))}<path d="${C(50.6, 35.5, 1)} ${C(53.4, 35.5, 1)}" style="fill:oklch(.45 .13 var(--h))"/><path d="${C(42.5, 29.5, 1.7)}" fill="#26272d"/><path d="${C(42, 29, .55)}" fill="#fff"/><path d="${C(41, 36, 2.6)}" style="fill:oklch(.72 .16 var(--h))" opacity=".5"/><path d="${RR(24.5, 21, 11, 2.8, 1.4)}" style="fill:oklch(.36 .1 var(--h))"/>${SPEC(19, 27, 5.5, 2.2, -32, .75)}${SPEC(13, 38, 1.2, 3.5, 0, .45)}</g><g class="sp"><path d="${SPARK(39, 13, 3.5)}" fill="url(#c)"/></g>`,
      b: [['.pg', 'transform-origin:50% 100%'], ['.sp', 'opacity:0']],
      a: [['.cn', `@drop 1.3s ${EIO}`], ['.pg', `@wig 1.3s ${EIO}`], ['.sp', `@tw .6s ${OUT} .42s`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { drop: '0%,100%{transform:none;opacity:1}10%{transform:translateY(-3px) scale(.95,1.05);animation-timing-function:cubic-bezier(.5,0,.9,.5)}34%{transform:translateY(20px);opacity:1}35%,74%{transform:translateY(20px);opacity:0}75%{transform:translateY(-5px) scale(.3);opacity:0}90%{transform:scale(1.06);opacity:1}',
           wig: '0%,100%{transform:none}10%{transform:scale(1.03,.96)}34%{transform:none}40%{transform:scale(1.07,.91)}50%{transform:scale(.97,1.04) rotate(-5deg)}60%{transform:rotate(5deg)}70%{transform:rotate(-3deg)}80%{transform:rotate(1.4deg)}90%{transform:rotate(-.4deg)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}',
           shd: '0%,100%{transform:none}40%{transform:scaleX(1.08)}50%{transform:translateX(-1.5px)}60%{transform:translateX(1.5px)}70%{transform:translateX(-1px)}' },
      snd: [['.cn@10', 'tap', 3000, .25], ['.cn@34', 'clink', 2800, .7], ['.pg@40', 'thud', 110, .5], ['.pg@60', 'clink', 3800, .3]] },

    // ---------------------------------------------------------------- price tag
    { n: 'price-tag', t: 'label sale discount price dollar cost', cat: 'Commerce', h: 140, h2: 85,
      s: (() => {
        const tag = 'M28.9 9.4a4.4 4.4 0 0 1 6.2 0l9.4 9.4a5 5 0 0 1 1.5 3.6V51a5 5 0 0 1-5 5H23a5 5 0 0 1-5-5V22.4a5 5 0 0 1 1.5-3.6z';
        return `${SHADOW(32, 59, 13)}<g class="sp"><path d="${SPARK(48, 12, 4)}" fill="url(#c)"/></g><g class="tg"><path d="M30.4 10.9a4.4 4.4 0 0 1 6.2 0l9.4 9.4a5 5 0 0 1 1.5 3.6V52.5a5 5 0 0 1-5 5H24.5a5 5 0 0 1-5-5V23.9a5 5 0 0 1 1.5-3.6z" fill="url(#d)"/>${M(tag)}${M(C(32, 19, 3.6), 'mr')}<path d="${C(32, 19, 1.9)}" style="fill:oklch(.3 .05 var(--h))"/><g class="dl"><path d="M37 31.5c-.9-2-2.8-3-5.1-3-3 0-5 1.5-5 3.8 0 5.3 10.4 2.7 10.4 8.4 0 2.4-2.3 4-5.3 4-2.5 0-4.5-1.1-5.4-3.2M32 25.5v22.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>${SPEC(21.8, 26, 1.2, 5, 0, .6)}${SPEC(25.5, 14.5, 3, 1, -45, .7)}</g><path d="M32 18.5c-1.2-5.5-5.5-10.5-13-13.5" stroke-width="1.6" stroke-linecap="round" style="stroke:oklch(.78 .06 80)"/>`;
      })(),
      b: [['.tg', 'transform-box:view-box;transform-origin:32px 19px'], ['.sp', 'opacity:0']],
      a: [['.tg', `@swing 1.3s ${EIO}`], ['.dl', `@pop .6s ${EIO} .3s`], ['.sp', `@tw .6s ${OUT} .42s`], ['.sh', `@shd 1.3s ${EIO}`]],
      k: { swing: '0%,100%{transform:none}10%{transform:rotate(9deg)}30%{transform:rotate(-22deg)}48%{transform:rotate(14deg)}63%{transform:rotate(-8deg)}77%{transform:rotate(4deg)}89%{transform:rotate(-1.5deg)}',
           pop: '0%,100%{transform:none}40%{transform:scale(1.25)}65%{transform:scale(.94)}82%{transform:scale(1.03)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}',
           shd: '0%,100%{transform:none}10%{transform:translateX(-3px)}30%{transform:translateX(7px) scaleX(.9)}48%{transform:translateX(-4px)}63%{transform:translateX(2px)}' },
      snd: [['.tg@10', 'tap', 2400, .3], ['.tg@30', 'paper', .2, .35], ['.dl@40', 'pop', 650, .6], ['.tg@63', 'tap', 1800, .25]] },

    // ---------------------------------------------------------------- receipt
    { n: 'receipt', t: 'bill invoice payment pos print terminal', cat: 'Commerce', h: 240, h2: 150,
      x: `<clipPath id="cp"><path d="M0 0H64V35H0z"/></clipPath>`,
      s: (() => {
        let zz = 'M17 40V6.5';
        for (let k = 0; k < 10; k++) zz += `L${f(17 + k * 3 + 1.5)} 4L${f(17 + (k + 1) * 3)} 6.5`;
        zz += 'V40Z';
        return `${SHADOW(32, 59, 22)}<g clip-path="url(#cp)"><g class="pa">${M(zz, 'p')}<path d="${zz}" stroke="#d6ccb8" stroke-width=".8" stroke-linejoin="round"/><path d="M21 12h14M21 16.5h22M21 21h18" stroke="#c4bba9" stroke-width="1.6" stroke-linecap="round"/><path d="M21 25.5h22" stroke="#c4bba9" stroke-width="1" stroke-dasharray="1.5 1.5"/><path d="M21 30h9M36 30h7" stroke-width="2" stroke-linecap="round" style="stroke:oklch(.58 .16 var(--h))"/></g></g><g class="tm">${M(RR(8, 33, 48, 23, 7), 'w')}<path d="${RR(14.5, 32.6, 35, 3.6, 1.8)}" fill="#2a2b31"/>${M(RR(13, 40, 20, 10.5, 2.5), 'q')}<path d="M16.5 45.2h9" stroke-width="1.8" stroke-linecap="round" style="stroke:oklch(.86 .16 var(--h2))"/>${M(RR(37, 40, 6, 4.4, 1.6), 'k')}${M(RR(45, 40, 6, 4.4, 1.6), 'k')}${M(RR(37, 46.2, 6, 4.4, 1.6), 'k')}${M(RR(45, 46.2, 6, 4.4, 1.6))}${SPEC(13, 38, 4, 1, 0, .8)}</g>`;
      })(),
      b: [['.tm', 'transform-origin:50% 100%']],
      a: [['.pa', `@print 1.4s ${EIO}`], ['.tm', `@tm 1.4s ${EIO}`]],
      k: { print: '0%,100%{transform:none;opacity:1}8%{transform:translateY(1.5px)}16%{transform:translate(5px,-10px) rotate(9deg);opacity:0}17%{transform:translateY(33px);opacity:0}18%{transform:translateY(33px);opacity:1}30%,34%{transform:translateY(24px)}44%,48%{transform:translateY(16px)}58%,62%{transform:translateY(8px)}74%{transform:translateY(-1.5px)}84%{transform:translateY(.5px)}92%{transform:none}',
           tm: '0%,100%{transform:none}8%{transform:scale(1.03,.96)}16%{transform:none}30%{transform:scale(1.02,.98)}36%{transform:none}44%{transform:scale(1.02,.98)}50%{transform:none}58%{transform:scale(1.02,.98)}64%{transform:none}74%{transform:scale(1.04,.96)}86%{transform:none}' },
      snd: [['.tm@8', 'beep', 1318.5, .4, .08], ['.pa@30', 'paper', .12, .3], ['.pa@44', 'paper', .12, .3], ['.pa@58', 'paper', .12, .3], ['.pa@74', 'beep', 1760, .6, .12]] },

    // ---------------------------------------------------------------- storefront
    { n: 'storefront', t: 'shop store market retail building awning', cat: 'Commerce', h: 18, h2: 215,
      x: `<clipPath id="cp"><path d="${RR(14, 34, 17, 13, 2.5)} ${RR(35, 34, 14, 22, 2.5)}"/></clipPath>`,
      s: (() => {
        let aw = '';
        for (let i = 0; i < 6; i++) {
          const t0 = 12 + i * 40 / 6, t1 = 12 + (i + 1) * 40 / 6, b0 = 8 + i * 8, b1 = b0 + 8;
          aw += M(`M${f(t0)} 13L${f(t1)} 13L${b1} 25A4 4 0 0 1 ${b0} 25Z`, i % 2 ? 'w' : 'b');
        }
        return `${SHADOW(32, 59, 23)}<g class="sf">${M(RR(10, 22, 44, 34, 4), 'p')}${M(RR(9, 52, 46, 5, 2.5), 'k')}${M(RR(14, 34, 17, 13, 2.5), 'c')}${M(RR(13, 47, 19, 2.6, 1.3), 'k')}${M(RR(35, 34, 14, 22, 2.5), 'c')}<path d="${RR(35, 34, 14, 22, 2.5)}" style="stroke:oklch(.45 .06 var(--h2))" stroke-width="1"/><g clip-path="url(#cp)"><path class="gl" d="M10 56 24 30h5L15 56z" fill="#fff" opacity=".6"/></g>${M(C(37.8, 46, 1), 'mr')}${SPEC(16.5, 36.5, 2.4, .9, -30, .8)}<g class="aw">${M(RR(9, 9.5, 46, 5, 2.5), 'd')}${aw}</g><g class="sg"><path d="M40 34.5 37.5 38M42 34.5l2.5 3.5" stroke="#8a8f98" stroke-width=".8"/>${M(RR(35.5, 37.5, 11, 6, 1.6), 'w')}<path d="M38 40.5h6" stroke-width="1.6" stroke-linecap="round" style="stroke:oklch(.62 .17 150)"/></g></g>`;
      })(),
      b: [['.sf', 'transform-box:view-box;transform-origin:32px 56px'], ['.aw', 'transform-origin:50% 0'], ['.sg', 'transform-box:view-box;transform-origin:41px 34.5px'], ['.gl', 'transform:translateX(-30px)']],
      a: [['.sf', `@sf 1.2s ${EIO}`], ['.aw', `@aw 1.2s ${EIO}`], ['.sg', `@sg 1s ${EIO} .15s`], ['.gl', `@gl .6s ${OUT} .35s`], ['.sh', `@shd 1.2s ${EIO}`]],
      k: { sf: '0%,100%{transform:none}10%{transform:scale(1.04,.94)}28%{transform:scale(.97,1.04)}44%{transform:scale(1.01,.99)}58%{transform:none}',
           aw: '0%,100%{transform:none}10%{transform:scaleY(.72)}30%{transform:scaleY(1.2)}44%{transform:scaleY(.92)}58%{transform:scaleY(1.05)}72%{transform:scaleY(.98)}',
           sg: '0%,100%{transform:none}22%{transform:rotate(22deg)}42%{transform:rotate(-15deg)}60%{transform:rotate(8deg)}76%{transform:rotate(-3.5deg)}90%{transform:rotate(1deg)}',
           gl: '0%{transform:translateX(-30px)}100%{transform:translateX(40px)}',
           shd: '0%,100%{transform:none}10%{transform:scaleX(1.05)}28%{transform:scaleX(.97)}' },
      snd: [['.sf@10', 'wood', 700, .35], ['.sg@22', 'glass', 2349, .6, 1.2], ['.sf@28', 'wood', 500, .3], ['.aw@30', 'paper', .18, .25], ['.sg@42', 'wood', 1000, .25]] },

    // ---------------------------------------------------------------- diamond
    { n: 'diamond', t: 'gem jewel premium luxury vip crystal', cat: 'Commerce', h: 205, h2: 285,
      s: (() => {
        const A = [7, 23], B = [18, 10.5], K = [32, 10.5], Cc = [46, 10.5], D = [57, 23], E = [21, 23], G = [43, 23], Pp = [32, 56];
        const out = P([A, B, Cc, D, Pp]);
        const fc = [[[A, B, E], 'c', 1], [[B, K, E], 'bu', 1], [[K, G, E], 'c', .75], [[K, Cc, G], 'du', 1], [[Cc, D, G], 'du', .85],
          [[A, E, Pp], 'bu', 1], [[E, G, Pp], 'c', .8], [[G, D, Pp], 'du', 1]];
        const facets = fc.map(([p, m, o]) => `<path d="${P(p)}" fill="url(#${m})" opacity="${o}"/>`).join('');
        return `${SHADOW(32, 59, 13)}<g class="s1"><path d="${SPARK(52, 8, 4.5)}" fill="url(#c)"/></g><g class="s2"><path d="${SPARK(9, 12, 3.2)}" fill="url(#c)"/></g><g class="s3"><path d="${SPARK(51, 42, 3)}" fill="url(#c)"/></g><g class="dm"><path d="${out}" stroke="url(#du)" stroke-width="3.5" stroke-linejoin="round" fill="url(#du)"/>${facets}<path d="M7 23h50M18 10.5 21 23 32 56 43 23 46 10.5M32 10.5 21 23M32 10.5 43 23" stroke="#fff" stroke-opacity=".45" stroke-width=".9" stroke-linejoin="round"/><path d="${out}" fill="url(#s)" opacity=".7"/><path d="${out}" stroke="url(#r)" stroke-width="1" stroke-linejoin="round"/><g clip-path="url(#cp)"><path class="gl" d="M6 56 26 4h6L12 56z" fill="#fff" opacity=".6"/></g>${SPEC(20, 15.5, 3.4, 1.2, -40, .9)}</g>`;
      })(),
      x: `<clipPath id="cp"><path d="M7 23 18 10.5H46L57 23 32 56Z"/></clipPath>`,
      b: [['.dm', 'transform-box:view-box;transform-origin:32px 56px'], ['.gl', 'transform:translateX(-36px)'], ['.s1,.s2,.s3', 'opacity:0']],
      a: [['.dm', `@dm 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`], ['.gl', `@gl .55s ${OUT} .3s`], ['.s1', `@tw .7s ${OUT} .38s`], ['.s2', `@tw .7s ${OUT} .5s`], ['.s3', `@tw .7s ${OUT} .6s`]],
      k: { dm: '0%,100%{transform:none}12%{transform:translateY(1px) scale(1.07,.9)}34%{transform:translateY(-8px) rotate(-8deg) scale(.96,1.06)}52%{transform:translateY(-5px) rotate(6deg) scale(1.03)}68%{transform:translateY(0) rotate(-2deg) scale(1.04,.96)}82%{transform:rotate(1deg)}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:scaleX(1.08)}34%{transform:scaleX(.7);opacity:.55}68%{transform:scaleX(1.06);opacity:1}',
           gl: '0%{transform:translateX(-36px)}100%{transform:translateX(40px)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}' },
      snd: [['.dm@12', 'tap', 2600, .25], ['.s1@40', 'glass', 2637, .45, 1.1], ['.s2@40', 'clink', 4200, .3], ['.dm@68', 'clink', 3200, .65]] },

    // ---------------------------------------------------------------- trophy
    { n: 'trophy', t: 'award winner prize cup champion achievement', cat: 'Commerce', h: 78, h2: 300,
      s: (() => {
        const p = star(32, 21, 6, 2.6), so = 'M' + p.map((q) => q.join(' ')).join('L') + 'Z';
        const cf = (cls, x, y, hue, w = 3.2, h = 5.6) => `<g class="${cls}"><path d="${RR(x, y, w, h, 1.2)}" style="fill:oklch(.7 .2 ${hue})"/><path d="${RR(x, y, w, h * .45, 1)}" fill="#fff" opacity=".35"/></g>`;
        return `${SHADOW(32, 59, 17)}${cf('c1', 13, 8, 350)}${cf('c2', 47, 6, 210)}${cf('c3', 8, 24, 150, 4, 4)}${cf('c4', 54, 22, 300)}<g class="s1"><path d="${SPARK(32, 3.5, 3.4)}" fill="url(#c)"/></g><g class="tp"><path d="M16.5 13H11.5a4.6 4.6 0 0 0-.8 9.1l7.8 2.4M47.5 13h5a4.6 4.6 0 0 1 .8 9.1l-7.8 2.4" stroke="url(#du)" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>${M('M15 9h34v9a17 17 0 0 1-34 0z')}<path d="M15 9a17 3 0 1 0 34 0a17 3 0 1 0 -34 0z" fill="url(#du)"/><path d="M15 9a17 3 0 0 0 34 0" stroke="#fff" stroke-opacity=".7" stroke-width=".8"/><path d="${so}" fill="#fff" opacity=".85" stroke="#fff" stroke-opacity=".85" stroke-width="1.2" stroke-linejoin="round"/>${M('M29 34h6l1.6 9h-9.2z', 'd')}${M(RR(23, 42, 18, 4.5, 2.2))}${M(RR(17, 46, 30, 10.5, 3), 'q')}${M(RR(25, 49, 14, 4.6, 1.3))}${SPEC(20.5, 16, 1.5, 5, 10, .75)}${SPEC(19, 47.8, 3, .7, 0, .5)}</g>`;
      })(),
      b: [['.tp', 'transform-origin:50% 100%'], ['.c1,.c2,.c3,.c4,.s1', 'opacity:0']],
      a: [['.tp', `@hop 1.2s ${EIO}`], ['.sh', `@shd 1.2s ${EIO}`], ['.c1', `@k1 .8s ${OUT} .32s`], ['.c2', `@k2 .8s ${OUT} .36s`], ['.c3', `@k3 .8s ${OUT} .42s`], ['.c4', `@k4 .8s ${OUT} .4s`], ['.s1', `@tw .7s ${OUT} .34s`]],
      k: { hop: '0%,100%{transform:none}12%{transform:scale(1.08,.9)}32%{transform:translateY(-12px) scale(.95,1.06) rotate(-3deg)}50%{transform:translateY(0) scale(1.1,.9)}62%{transform:translateY(-2.5px) scale(.98,1.02) rotate(1deg)}76%{transform:scale(1.02,.98)}88%{transform:none}',
           shd: '0%,100%{transform:none;opacity:1}12%{transform:scaleX(1.08)}32%{transform:scaleX(.62);opacity:.5}50%{transform:scaleX(1.14);opacity:1}62%{transform:scaleX(.94)}',
           k1: '0%{opacity:0;transform:translate(17px,8px) scale(.3)}25%{opacity:1;transform:translate(2px,-2px) rotate(90deg)}100%{opacity:0;transform:translate(-2px,10px) rotate(260deg)}',
           k2: '0%{opacity:0;transform:translate(-14px,9px) scale(.3)}25%{opacity:1;transform:translate(-1px,-2px) rotate(-90deg)}100%{opacity:0;transform:translate(3px,12px) rotate(-240deg)}',
           k3: '0%{opacity:0;transform:translate(22px,-10px) scale(.3)}25%{opacity:1;transform:translate(2px,-3px) rotate(60deg)}100%{opacity:0;transform:translate(-1px,9px) rotate(200deg)}',
           k4: '0%{opacity:0;transform:translate(-20px,-9px) scale(.3)}25%{opacity:1;transform:translate(-2px,-3px) rotate(-70deg)}100%{opacity:0;transform:translate(2px,10px) rotate(-220deg)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}' },
      snd: [['.c1@25', 'pop', 700, .35], ['.tp@50', 'clink', 2400, .7], ['.tp@50', 'thud', 120, .45], ['.s1@40', 'glass', 2093, .4, 1.1]] },

    // ---------------------------------------------------------------- crown
    { n: 'crown', t: 'king queen royal premium vip pro', cat: 'Commerce', h: 86, h2: 352,
      s: (() => {
        const out = P([[10, 21], [21, 33], [32, 14], [43, 33], [54, 21], [50.5, 44], [13.5, 44]]);
        const gem = (cx, cy, r) => `${M(C(cx, cy, r), 'c')}${SPEC(cx - r * .35, cy - r * .35, f(r * .35), f(r * .2), -40, .95)}`;
        return `${SHADOW(32, 59, 19)}<g class="cr"><path d="${out}" stroke="url(#du)" stroke-width="3.4" stroke-linejoin="round" fill="url(#du)"/>${M(out)}<path d="M21 33 24 43M43 33l-3 10" stroke="#fff" stroke-opacity=".3" stroke-width="1" stroke-linecap="round"/>${M(P([[32, 26], [36.5, 31.5], [32, 37], [27.5, 31.5]]), 'c')}${SPEC(30.6, 29.6, 1.2, .7, -45, .9)}${M(RR(11, 42, 42, 11, 4.5), 'd')}<path d="M14 44.6h36" stroke="#fff" stroke-opacity=".5" stroke-width="1" stroke-linecap="round"/>${gem(21, 47.5, 2.3)}${gem(32, 47.5, 3)}${gem(43, 47.5, 2.3)}${M(C(10, 20, 3.3), 'w')}${M(C(32, 12.5, 3.7), 'w')}${M(C(54, 20, 3.3), 'w')}${SPEC(17, 27, 1, 3.6, -40, .55)}${SPEC(31, 11.2, 1.3, .8, -40, .95)}</g><g class="sp"><path d="${SPARK(46, 9, 4)}" fill="url(#c)"/></g><g class="s2"><path d="${SPARK(14, 34, 2.8)}" fill="#fff"/></g>`;
      })(),
      b: [['.cr', 'transform-origin:50% 100%'], ['.sp,.s2', 'opacity:0']],
      a: [['.cr', `@crown 1.25s ${EIO}`], ['.sh', `@shd 1.25s ${EIO}`], ['.sp', `@tw .65s ${OUT} .5s`], ['.s2', `@tw .6s ${OUT} .62s`]],
      k: { crown: '0%,100%{transform:none}10%{transform:scale(1.06,.92)}30%{transform:translateY(-11px) rotate(-9deg) scale(.96,1.05)}46%{transform:translateY(0) rotate(5deg) scale(1.08,.93)}60%{transform:rotate(-4deg)}74%{transform:rotate(2deg)}88%{transform:rotate(-.6deg)}',
           shd: '0%,100%{transform:none;opacity:1}10%{transform:scaleX(1.06)}30%{transform:scaleX(.65);opacity:.5}46%{transform:scaleX(1.12);opacity:1}60%{transform:translateX(-1.5px)}74%{transform:translateX(1px)}',
           tw: '0%{opacity:0;transform:scale(0) rotate(-45deg)}40%{opacity:1;transform:scale(1.3) rotate(10deg)}100%{opacity:0;transform:scale(.5) rotate(45deg)}' },
      snd: [['.cr@10', 'tap', 2000, .25], ['.cr@46', 'clink', 2800, .7], ['.cr@46', 'thud', 140, .35], ['.cr@60', 'clink', 3600, .3], ['.sp@40', 'glass', 2637, .4, 1.1]] },
  ]);
})();
