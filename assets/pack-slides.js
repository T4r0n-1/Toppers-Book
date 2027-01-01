// Moving slides of everything on sale (home, /pack.html, /sst.html): they change by themselves and can be swiped.
// Nothing shows until the SST PDF is uploaded, so this can go live before it.
import { PLANS } from './pack-plans.js?v=1';
const EVERY = 4500;
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
const pic = name => { const i = el('img'); i.src = `/assets/pack/small-${name}.webp`; i.alt = ''; i.width = 560; i.height = 792; i.loading = 'lazy'; return i; };
const SLIDES = [
  { id: 'board-pack-30', tone: 'one', title: 'Maths + Science', text: 'Key lines, easy tricks and PYQs of every chapter', link: '/pack.html', art: ['science-184', 'maths-116'] },
  { id: 'sst-pack', tone: 'two', title: 'SST', text: 'All four books, tricks, PYQs and map work', link: '/sst.html?plan=sst-pack', art: ['sst-215', 'sst-15'] },
  { id: 'both-packs', tone: 'all', title: 'Both packs', text: 'Maths + Science and SST', link: (typeof document !== 'undefined' && document.body.dataset.pack === 'sst' ? '/sst.html' : '/pack.html') + '?plan=both-packs', art: ['science-184', 'sst-15', 'maths-116'] }
];
function slide(s, i) {
  const li = el('li', 'psl-s psl-' + s.tone), a = el('a'), words = el('span', 'psl-w'), price = el('span', 'psl-p'), art = el('span', 'psl-a');
  li.setAttribute('aria-roledescription', 'slide'); li.setAttribute('aria-label', `${i + 1} of ${SLIDES.length}`); a.href = s.link; a.draggable = false;
  const p = PLANS[s.id]; if (p.price() < p.regular) { const cut = el('s', '', '₹' + p.regular); cut.setAttribute('aria-label', 'Regular price ₹' + p.regular); price.append(cut); }
  price.append(el('b', '', '₹' + p.price()), el('i', '', 'See inside'));
  words.append(el('strong', '', s.title), el('span', '', s.text), price); art.append(...s.art.map(pic)); a.append(words, art); li.append(a); return li;
}
if (typeof document !== 'undefined' && document.body.dataset.pack === 'sst') SLIDES.push(SLIDES.shift()); // the SST page starts with SST
export function slides(place) {
  const box = el('section', 'psl'), track = el('ul', 'psl-t'), foot = el('div', 'psl-f');
  box.setAttribute('aria-roledescription', 'carousel'); box.setAttribute('aria-label', 'Revision packs'); track.tabIndex = 0;
  track.append(...SLIDES.map(slide));
  const dots = SLIDES.map((s, i) => { const b = el('button', 'psl-d'); b.type = 'button'; b.setAttribute('aria-label', 'Show ' + s.title); b.onclick = () => { go(i); rest(); }; return b; });
  const stop = el('button', 'psl-x'); stop.type = 'button';
  foot.append(...dots, stop); box.append(track, foot); place.replaceChildren(box);
  const now = () => Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
  const go = i => track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' });
  const mark = () => dots.forEach((d, i) => { i === now() ? d.setAttribute('aria-current', 'true') : d.removeAttribute('aria-current'); });
  // Stops for good with the pause button, and waits while someone touches, points at or tabs into it.
  let off = matchMedia('(prefers-reduced-motion: reduce)').matches, busy = false, seen = true, until = 0;
  const rest = () => { until = Date.now() + 9000; };
  const label = () => { stop.textContent = off ? '▶' : '❚❚'; stop.setAttribute('aria-label', off ? 'Play slides' : 'Pause slides'); };
  stop.onclick = () => { off = !off; until = 0; label(); }; label(); mark();
  track.addEventListener('scroll', mark, { passive: true });
  for (const e of ['touchstart', 'touchend', 'wheel', 'pointerdown']) track.addEventListener(e, rest, { passive: true });
  box.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') busy = true; }); box.addEventListener('pointerleave', () => { busy = false; });
  box.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) busy = true; }); box.addEventListener('focusout', () => { busy = false; });
  new IntersectionObserver(e => { seen = e.at(-1).isIntersecting; }, { threshold: .4 }).observe(box);
  addEventListener('resize', () => track.scrollTo({ left: now() * track.clientWidth }));
  setInterval(() => { if (!off && !busy && seen && !document.hidden && Date.now() > until) go((now() + 1) % SLIDES.length); }, EVERY);
}
const place = typeof document !== 'undefined' && document.getElementById('pack-slides');
if (place) fetch('/api/pack/config?pack=both-packs').then(r => r.json()).then(c => { if (c.open) slides(place); }).catch(() => {});
