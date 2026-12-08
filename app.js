(() => {
  const { ICONS, css, svg, code, pascal, events } = window.KI;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const byName = Object.fromEntries(ICONS.map((i) => [i.n, i]));
  const CATS = [...new Set(ICONS.map((i) => i.cat))];

  // ---------- state ----------
  const TINTS = [['Natural', null], ['Blue', 250], ['Violet', 295], ['Pink', 350], ['Orange', 45], ['Green', 150]];
  const SPEEDS = [['Slow', 0.6], ['Normal', 1], ['Snappy', 1.5]];
  const SIZES = [32, 40, 48, 56, 64];
  const st = { cat: 'All', tint: null, speed: 1, size: 32, sound: true, tab: 'react', pick: null, code: false };
  try { Object.assign(st, JSON.parse(localStorage.getItem('ki-opts4') || '{}'), { pick: null, cat: 'All' }); } catch (_) {}
  const save = () => { try { localStorage.setItem('ki-opts4', JSON.stringify({ tint: st.tint, speed: st.speed, size: st.size, sound: st.sound, tab: st.tab, code: st.code })); } catch (_) {} };

  const style = document.createElement('style');
  document.head.appendChild(style);
  // the page starts every animation itself (no :hover), so sound and motion always begin on the same frame
  const restyle = () => { style.textContent = ICONS.map((i) => css(i, 'ki-' + i.n, st.speed, false)).join('\n'); };
  const ic = (n) => svg(byName[n], { size: st.size });
  // start (or rewind) an icon's animation without forcing a layout pass
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  const play = (host, restart = true) => {
    const s = host && (host.tagName === 'svg' ? host : $('svg', host));
    if (!s || RM.matches) return;
    if (s.classList.contains('ki-on')) {
      if (!restart) return;                       // hover while playing: let it finish, no jank
      for (const a of s.getAnimations({ subtree: true })) { a.currentTime = 0; a.play(); }
    } else s.classList.add('ki-on');
    clearTimeout(s._t);
    s._t = setTimeout(() => s.classList.remove('ki-on'), 1700 / st.speed);
  };

  const sound = (icon, el) => { if (st.sound && icon.snd) KISound.playIcon(icon, { el, speed: st.speed }); };
  const uiTick = () => { if (st.sound) KISound.fx('tap', 2800, 0.35); };

  addEventListener('pointerdown', () => { if (st.sound) KISound.warm(); }, { once: true, capture: true });

  // ---------- sidebar ----------
  const SPK = (on) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/>${on ? '<path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18.5 6.5a8 8 0 0 1 0 11"/>' : '<path d="m16 9.5 5 5M21 9.5l-5 5"/>'}</svg>`;
  function paintSide() {
    const counts = { All: ICONS.length };
    ICONS.forEach((i) => (counts[i.cat] = (counts[i.cat] || 0) + 1));
    $('#cats').innerHTML = CATS.map((c, k) => `<button class="ct" data-cat="${esc(c)}" aria-pressed="${c === st.cat}" style="--k:${k}">${esc(c)}<span class="n">${counts[c] || 0}</span></button>`).join('');
    $('#nav-all').setAttribute('aria-pressed', st.cat === 'All');
    $('#tints').innerHTML = TINTS.map(([l, v]) => `<button class="dot${v == null ? ' nat' : ''}" data-tint="${v ?? ''}" aria-pressed="${v === st.tint}" aria-label="${l}" title="${l}" style="${v == null ? '' : `--c:${v}`}"><i></i></button>`).join('');
    $('#tintv').textContent = (TINTS.find(([, v]) => v === st.tint) || TINTS[0])[0];
    const si = Math.max(0, SPEEDS.findIndex(([, v]) => v === st.speed));
    $('#speeds').style.setProperty('--i', si);
    $('#speeds').innerHTML = SPEEDS.map(([l, v]) => `<button data-sp="${v}" aria-pressed="${v === st.speed}">${l}</button>`).join('');
    $('#spdv').textContent = st.speed + '×';
    $('#sndl').innerHTML = `Sound<span class="st">${st.sound ? 'On' : 'Off'}</span>`;
    $('#nav-sound').setAttribute('aria-pressed', st.sound);
    $('#idlehint').textContent = st.sound ? 'Click an icon to preview it with sound.' : 'Click an icon to preview it.';
    const dark = document.documentElement.dataset.theme === 'dark';
    document.querySelectorAll('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', (b.dataset.themeSet === 'dark') === dark));
    $('#size').innerHTML = SIZES.map((s) => `<option value="${s}"${s === st.size ? ' selected' : ''}>${s} px</option>`).join('');
    const d = document.documentElement;
    d.style.setProperty('--sz', st.size + 'px');
    if (st.tint == null) d.removeAttribute('data-tint'); else { d.dataset.tint = ''; d.style.setProperty('--tint', st.tint); }
  }
  $('#side').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.cat) { st.cat = st.cat === b.dataset.cat ? 'All' : b.dataset.cat; paintSide(); paintGrid(); uiTick(); }
    else if ('tint' in b.dataset) { st.tint = b.dataset.tint === '' ? null : +b.dataset.tint; save(); paintSide(); paintDock(); uiTick(); }
    else if (b.dataset.sp) { st.speed = +b.dataset.sp; save(); restyle(); paintSide(); uiTick(); }
    else if (b.id === 'theme') {
      const d = document.documentElement, next = d.dataset.theme === 'dark' ? 'light' : 'dark';
      d.dataset.theme = next; try { localStorage.setItem('ki-theme', next); } catch (_) {}
      $('meta[name=theme-color]').content = next === 'dark' ? '#0b0b0c' : '#ffffff'; paintSide();
    }
  });
  // theme switch: the new theme grows out of the button as a circle (View Transitions), with a sliding thumb
  document.querySelector('.theme-sw').addEventListener('click', (e) => {
    const b = e.target.closest('[data-theme-set]'); if (!b) return;
    const d = document.documentElement, next = b.dataset.themeSet;
    if ((d.dataset.theme || 'light') === next) return;
    const apply = () => {
      d.dataset.theme = next;
      try { localStorage.setItem('ki-theme', next); } catch (_) {}
      const m = $('meta[name=theme-color]'); if (m) m.content = next === 'dark' ? '#0b0b0c' : '#ffffff';
      paintSide();
    };
    const ic = byName[next === 'dark' ? 'moon' : 'sun'];
    if (st.sound) { KISound.fx('click', .6, 1); KISound.playIcon(ic, { el: b, speed: st.speed }); }
    setTimeout(() => play($('.gi', b)), 60);
    if (!document.startViewTransition || RM.matches) return apply();
    const r = b.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    d.classList.add('vt');
    const t = document.startViewTransition(apply);
    t.ready.then(() => d.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${R}px at ${x}px ${y}px)`] },
      { duration: 650, easing: 'cubic-bezier(.65,0,.25,1)', pseudoElement: '::view-transition-new(root)' }));
    t.finished.finally(() => d.classList.remove('vt'));
  });
  $('#nav-sound').addEventListener('click', (e) => { e.stopPropagation(); play($('#sndi')); st.sound = !st.sound; save(); paintSide(); if (st.sound) KISound.fx('glass', 1568, .6, .8); });
  $('#nav-all').addEventListener('click', (e) => { e.stopPropagation(); play($('.gi', e.currentTarget)); st.cat = 'All'; $('#q').value = ''; paintSide(); paintGrid(); uiTick(); });
  $('#nav-rand').addEventListener('click', (e) => {
    e.stopPropagation(); play($('.gi', e.currentTarget));
    const pool = shown.length ? shown : ICONS, i = pool[Math.floor(Math.random() * pool.length)];
    const t = grid.querySelector(`[data-n="${i.n}"]`);
    if (t) { t.scrollIntoView({ block: 'center', behavior: 'smooth' }); play(t); sound(i, t); }
    pick(i);
  });
  // UI glyphs are our own icons; they play their animation on hover
  document.querySelectorAll('.gi[data-ic]').forEach((g) => { const i = byName[g.dataset.ic]; if (i) g.innerHTML = svg(i, { size: 22 }); });
  document.querySelectorAll('.nv, .theme-sw button').forEach((b) => b.addEventListener('pointerenter', () => { const g = $('.gi', b); if (g) play(g, false); }));
  // live GitHub stars/forks: cached 10 min (the public API allows 60 calls/hour), refreshed while the tab is open
  const REPO = 'mdanassaif/Special-IconsRoom-';
  const ghPaint = (d) => {
    const f = (n) => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n);
    const sEl = $('#ghs'), was = sEl.textContent;
    sEl.textContent = f(d.s); $('#ghf').textContent = f(d.f);
    if (was !== '–' && was !== sEl.textContent) { sEl.classList.remove('bump'); void sEl.offsetWidth; sEl.classList.add('bump'); }
  };
  const ghLoad = async (force) => {
    let c = null; try { c = JSON.parse(localStorage.getItem('ir-gh') || 'null'); } catch (_) {}
    if (c) ghPaint(c);
    if (!force && c && Date.now() - c.t < 6e5) return;
    try {
      const r = await fetch('https://api.github.com/repos/' + REPO, { headers: { Accept: 'application/vnd.github+json' } });
      if (!r.ok) return;
      const j = await r.json(), d = { s: j.stargazers_count | 0, f: j.forks_count | 0, t: Date.now() };
      ghPaint(d); try { localStorage.setItem('ir-gh', JSON.stringify(d)); } catch (_) {}
    } catch (_) {}
  };
  ghLoad(); setInterval(() => { if (!document.hidden) ghLoad(); }, 6e5);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) ghLoad(); });
  const brand = $('.brand');
  const bounce = () => { brand.classList.remove('hop'); requestAnimationFrame(() => brand.classList.add('hop')); };
  brand.addEventListener('mouseenter', bounce);
  brand.addEventListener('animationend', (e) => { if (e.animationName === 'lg-ball') brand.classList.remove('hop'); });
  setTimeout(bounce, 500);
  $('#size').addEventListener('change', (e) => { st.size = +e.target.value; save(); grid.style.setProperty('--sz', st.size + 'px'); });

  // ---------- grid ----------
  const grid = $('#grid');
  let shown = ICONS;
  function paintGrid(anim = true) {
    const q = $('#q').value.trim().toLowerCase();
    shown = ICONS.filter((i) => (st.cat === 'All' || i.cat === st.cat) && (!q || i.n.includes(q) || i.t.includes(q)));
    grid.innerHTML = shown.map((i, k) => `<button class="tile" data-n="${i.n}" aria-label="${i.n}" aria-pressed="${st.pick === i}" style="--i:${anim ? Math.min(k, 60) : 0}${anim ? '' : ';animation:none'}">${ic(i.n)}</button>`).join('');
    $('#empty').hidden = shown.length > 0; $('#emq').textContent = q;
    $('#q').placeholder = `Search ${ICONS.length} icons`; $('#bcn').textContent = ICONS.length;
    $('#idlec').textContent = `${shown.length} icon${shown.length === 1 ? '' : 's'}`;
  }
  grid.addEventListener('pointerover', (e) => {
    const t = e.target.closest('.tile'); if (!t || t.contains(e.relatedTarget)) return;
    play(t, false);
  });
  grid.addEventListener('click', (e) => {
    const t = e.target.closest('.tile'); if (!t) return;
    const i = byName[t.dataset.n];
    play(t); sound(i, t); pick(st.pick === i ? null : i, false);
  });
  grid.addEventListener('focusin', (e) => { const t = e.target.closest('.tile'); if (t) play(t, false); });

  // ---------- dock ----------
  const TABS = [['react', 'React'], ['svg', 'SVG']];
  const exportCode = (tab = st.tab) => {
    const i = st.pick, o = st.tint == null ? i : Object.assign({}, i, { h: st.tint, h2: st.tint });
    return code(o, tab, { speed: st.speed, size: st.size });
  };
  function hl(src) {
    return esc(src).split('\n').map((l) => /^\s*\/\//.test(l) ? `<span class="c">${l}</span>` : l
      .replace(/(&quot;[^&\n]*?&quot;|`[^`]*`)/g, '<span class="s">$1</span>')
      .replace(/\b(import|export|function|return|type|from|const)\b/g, '<span class="k">$1</span>')
      .replace(/(&lt;\/?)([\w.]+)/g, '$1<span class="t">$2</span>')).join('\n');
  }
  function paintDock() {
    const p = st.pick;
    $('#idle').hidden = !!p; $('#pick').hidden = !p;
    if (!p) return;
    $('#pv').innerHTML = svg(p, { size: 30 });
    $('#pname').textContent = p.n;
    $('#ptags').textContent = p.cat;
    $('#pjsx').innerHTML = `<span class="pm">npx shadcn add</span> ${location.host === 'motion.iconsroom.com' ? '' : 'motion.iconsroom.com'}/r/${p.n}`;
    $('#vcode').setAttribute('aria-pressed', st.code);
    $('#codewrap').hidden = !st.code;
    if (st.code) {
      const src = exportCode(), lines = src.split('\n');
      const file = st.tab === 'react' ? `${pascal(p.n)}Icon.tsx` : `${p.n}.svg`;
      $('#ctabs').innerHTML = `<div class="seg">${TABS.map(([v, l]) => `<button data-t="${v}" aria-pressed="${v === st.tab}">${l}</button>`).join('')}</div>`
        + `<span class="cfile">${file}</span><span class="cmeta">${lines.length} lines · ${(new Blob([src]).size / 1024).toFixed(1)} KB</span>`
        + `<button class="ccopy" data-copy><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>Copy</button>`;
      $('#code').innerHTML = hl(src).split('\n').map((l) => `<span class="ln">${l || ' '}</span>`).join('\n');
    }
  }
  $('#ccmd').addEventListener('click', () => copy(`npx shadcn@latest add https://motion.iconsroom.com/r/${st.pick.n}.json`, `Copied install for ${pascal(st.pick.n)}Icon`));
  function pick(i, previewPlay = true) {
    st.pick = i; paintDock();
    $$('.tile', grid).forEach((t) => t.setAttribute('aria-pressed', t.dataset.n === (i && i.n)));
    if (i) { if (previewPlay) play($('#pv')); else play($('#pv')); history.replaceState(null, '', '#' + i.n); }
    else history.replaceState(null, '', location.pathname + location.search);
  }
  function step(d) {
    if (!st.pick || !shown.length) return;
    const k = shown.indexOf(st.pick), i = shown[(k + d + shown.length) % shown.length];
    const t = $(`.tile[data-n="${i.n}"]`, grid);
    pick(i); sound(i, t);
    if (t) { play(t); t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  $('#pv').addEventListener('click', () => { play($('#pv')); sound(st.pick, $('#pv')); });
  $('#vcode').addEventListener('click', () => { st.code = !st.code; save(); paintDock(); });
  $('#ctabs').addEventListener('click', (e) => {
    if (e.target.closest('[data-copy]')) return copy(exportCode(), st.tab === 'react' ? `Copied ${pascal(st.pick.n)}Icon` : `Copied ${st.pick.n}.svg`);
    const b = e.target.closest('[data-t]'); if (b) { st.tab = b.dataset.t; save(); paintDock(); }
  });
  $('#creact').addEventListener('click', () => copy(exportCode('react'), `Copied ${pascal(st.pick.n)}Icon`));
  $('#csvg').addEventListener('click', () => copy(exportCode('svg'), `Copied ${st.pick.n}.svg`));

  // ---------- keyboard ----------
  let qRaf = 0;
  $('#q').addEventListener('input', () => { cancelAnimationFrame(qRaf); qRaf = requestAnimationFrame(() => paintGrid(false)); });
  addEventListener('keydown', (e) => {
    const inQ = document.activeElement === $('#q');
    if (e.key === '/' && !inQ) { e.preventDefault(); $('#q').focus(); $('#q').select(); return; }
    if (e.key === 'Escape') { if (inQ) { $('#q').value = ''; paintGrid(); $('#q').blur(); } else pick(null); return; }
    if (inQ || !st.pick) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'c' && !getSelection().toString()) { e.preventDefault(); $('#creact').click(); }
  });

  // ---------- copy + toast ----------
  async function copy(text, msg) {
    try { await navigator.clipboard.writeText(text); }
    catch (_) { const t = document.createElement('textarea'); t.value = text; t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove(); }
    if (st.sound) { KISound.fx('glass', 1318.5, .5, .7); setTimeout(() => KISound.fx('glass', 1975.5, .5, 1), 90); }
    const el = $('#toast');
    el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m4.5 12.5 5 5 10-11"/></svg>${esc(msg)}`;
    el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1600);
  }

  // ---------- boot ----------
  if (document.documentElement.dataset.theme === 'dark') $('meta[name=theme-color]').content = '#0b0b0c';
  grid.style.setProperty('--sz', st.size + 'px');
  restyle(); paintSide(); paintGrid(); paintDock();
  const h = decodeURIComponent(location.hash.slice(1));
  if (byName[h]) pick(byName[h]);
})();
