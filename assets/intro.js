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

  const start = () => requestAnimationFrame(() => {
    if (done) return;
    root.classList.add('tb-intro-run');
    document.body.addEventListener('animationend', event => { if (event.target === document.body) end(); });
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
})();
