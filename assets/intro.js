// Header brand name: "Toppers Books" <-> "Toppers Code", typed like code.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const run = () => (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => {
    const el = document.querySelector('.site-header .brand-name b');
    if (!el) return;
    el.classList.add('tb-type');
    el.style.minWidth = el.offsetWidth + 'px';
    const words = ['Books', 'Code'];
    let w = 0, text = words[0];
    const wait = ms => new Promise(r => setTimeout(r, ms));
    const show = t => { text = t; el.textContent = t; };
    (async () => {
      await wait(3600);
      for (;;) {
        el.classList.add('tb-typing');
        while (text.length) { show(text.slice(0, -1)); await wait(70); }
        await wait(260);
        w = (w + 1) % words.length;
        for (const ch of words[w]) { show(text + ch); await wait(110 + Math.random() * 50); }
        el.classList.remove('tb-typing');
        await wait(w ? 2600 : 4200);
      }
    })();
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
})();

// Book-opening intro, on every page, first page of a visit and on every reload.
// The real page itself is the book's inside page: <body> is shrunk onto the page of a closed
// book, the cover opens, and the page zooms back to full size, so whatever page a visitor
// lands on (home, /downloads, ...) comes out of the book. Skipped for reduced motion,
// links with a #section, pages restored mid-scroll, and every later page in the session.
(() => {
  const root = document.documentElement;
  try {
    const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
    const reload = nav ? nav.type === 'reload' : performance.navigation && performance.navigation.type === 1;
    if (sessionStorage.getItem('tbIntroSeen') && !reload) return;
    sessionStorage.setItem('tbIntroSeen', '1');
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || location.hash) return;
  } catch { return; }
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  root.classList.add('tb-intro-on');

  const make = (cls, html) => { const d = document.createElement('div'); d.className = cls; d.setAttribute('aria-hidden', 'true'); d.innerHTML = html; return d; };
  const logo = '<img src="/assets/brand/toppers-logo-256.png" width="256" height="256" alt="">';
  const under = make('tb-intro-under', '<div class="tb-book"><div class="tb-edges"></div></div>');
  const over = make('tb-intro-over', `<div class="tb-book"><div class="tb-cover"><div class="tb-cover-front">${logo}<span class="brand-name">Toppers <b>Books</b></span><small>MAKE EVERY CHAPTER COUNT</small></div><div class="tb-cover-back">${logo}<span>Toppers Books</span></div></div></div>`);
  const skip = document.createElement('button');
  skip.type = 'button'; skip.className = 'tb-intro-skip'; skip.textContent = 'Skip intro ›';
  root.append(under, over, skip);

  let done = false;
  const end = () => {
    if (done) return;
    done = true;
    root.classList.remove('tb-intro-on', 'tb-intro-run');
    under.remove(); over.remove(); skip.remove();
    document.removeEventListener('click', swallow, true);
    window.scrollTo(0, 0);
  };
  // While the page is shrunk inside the book, a tap skips the intro instead of following a link.
  const swallow = event => { event.preventDefault(); event.stopPropagation(); end(); };
  document.addEventListener('click', swallow, true);
  document.addEventListener('keydown', event => { if (['Escape', 'Enter', ' '].includes(event.key)) end(); }, { once: true });
  setTimeout(end, 5000);

  // Fonts and the first pictures are made ready before the book moves (0.8s at most on slow internet),
  // because loading them in the middle of the zoom made it stutter.
  const ready = () => {
    const seen = [...root.querySelectorAll('img')].filter(i => i.loading !== 'lazy' && i.getBoundingClientRect().top < innerHeight);
    return Promise.race([
      Promise.all([document.fonts && document.fonts.ready, ...seen.map(i => i.decode().catch(() => {}))]),
      new Promise(r => setTimeout(r, 800))
    ]);
  };
  const start = () => ready().then(() => requestAnimationFrame(() => {
    if (done) return;
    root.classList.add('tb-intro-run');
    document.body.addEventListener('animationend', event => { if (event.target === document.body && event.animationName === 'tbBody') end(); });
  }));
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();

// Maths + science background: a faint graph-paper grid with slowly floating formulas and
// science icons, in the logo colours, behind every page's content (fixed, so content scrolls
// over it). Decorative only: aria-hidden, no pointer events. Phones get fewer pieces;
// reduced-motion visitors get the same picture without the movement (CSS).
(() => {
  const S = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const svg = (body, vb = '0 0 64 64') => `<svg viewBox="${vb}" ${S}>${body}</svg>`;
  const icons = {
    atom: svg('<circle cx="32" cy="32" r="4" fill="currentColor"/><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-60 32 32)"/>'),
    flask: svg('<path d="M25 6h14M28 6v18L12 52a5 5 0 0 0 4.5 7h31a5 5 0 0 0 4.5-7L36 24V6"/><path d="M18 42h28"/><circle cx="28" cy="50" r="2.5"/><circle cx="37" cy="47" r="1.8"/>'),
    triangle: svg('<path d="M8 54h48L8 12Z"/><path d="M8 46h8v8"/><path d="M44 54a12 12 0 0 0-3-8"/>'),
    dna: svg('<path d="M20 4c0 14 24 18 24 28S20 46 20 60M44 4c0 14-24 18-24 28s24 14 24 28"/><path d="M24 12h16M22 22h20M22 42h20M24 52h16"/>'),
    bulb: svg('<path d="M24 46h16M26 53h12M22 38a16 16 0 1 1 20 0c-2 2-2 4-2 8H24c0-4 0-6-2-8Z"/><path d="M32 18v10l-5 4"/>'),
    compass: svg('<circle cx="32" cy="10" r="4"/><path d="M30 14 14 58M34 14l16 44M20 42c8 4 16 4 24 0"/>'),
    circle: svg('<circle cx="32" cy="32" r="24"/><path d="M32 32h24"/><circle cx="32" cy="32" r="2.5" fill="currentColor"/>'),
    magnet: svg('<path d="M14 10v22a18 18 0 0 0 36 0V10H40v22a8 8 0 0 1-16 0V10Z"/><path d="M14 20h10M40 20h10"/>'),
    graph: svg('<path d="M8 8v48h48"/><path d="M12 48c10-2 14-30 24-30s10 14 18 16"/>'),
  };
  // [content, colour, left %, top %, size px, float animation, desktop-only]
  const T = t => `<b>${t}</b>`;
  const items = [
    [T('π'), 'purple', 6, 14, 54, 1],
    [icons.atom, 'teal', 88, 12, 70, 2],
    [T('a²+b²=c²'), 'orange', 64, 6, 22, 3, 1],
    [icons.triangle, 'yellow', 3, 46, 58, 2, 1],
    [T('∑'), 'teal', 93, 44, 48, 1, 1],
    [icons.flask, 'orange', 84, 70, 60, 3],
    [T('√x'), 'purple', 24, 80, 40, 2, 1],
    [icons.dna, 'purple', 46, 90, 52, 1, 1],
    [T('E=mc²'), 'teal', 9, 86, 24, 3],
    [icons.compass, 'teal', 30, 26, 50, 1, 1],
    [T('∫'), 'orange', 72, 34, 52, 2, 1],
    [icons.bulb, 'yellow', 54, 58, 54, 3, 1],
    [T('H₂O'), 'purple', 90, 92, 24, 2],
    [icons.circle, 'orange', 16, 62, 48, 1, 1],
    [T('sin θ'), 'yellow', 40, 10, 22, 3, 1],
    [icons.magnet, 'orange', 4, 30, 40, 3],
    [T('Δ'), 'teal', 66, 82, 40, 1, 1],
    [icons.graph, 'purple', 78, 52, 52, 2],
    [T('∞'), 'orange', 50, 34, 36, 2, 1],
  ];
  const run = () => {
    if (!document.body || document.querySelector('.tb-bg')) return;
    const bg = document.createElement('div');
    bg.className = 'tb-bg';
    bg.setAttribute('aria-hidden', 'true');
    bg.innerHTML = items.map(([html, c, x, y, s, a, d], i) =>
      `<i class="tb-bg-${c}${d ? ' tb-bg-wide' : ''}" style="left:${x}%;top:${y}%;--z:${s}px;--d:${-i * 1.7}s;--a:tbFloat${a}">${html}</i>`).join('');
    document.body.prepend(bg);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
})();
