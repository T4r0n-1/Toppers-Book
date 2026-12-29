// ₹99 pack: pop-up, Razorpay checkout and the buyer's pass.
// Index and Free PDFs load this with <body data-pack-popup>; /pack.html uses the same functions.
// Nothing shows until the server says the pack is open (live Razorpay keys + PDF uploaded from /admin.html).
import { OFFER, offerOn, price, setNow, showPrice, timeLeft } from './pack-offer.js';
const PASS = 'tb-pack-pass', ORDER = 'tb-pack-order', SEEN = 'tb-pack-popup';
const PAGE = '/pack.html';
const read = key => { try { return JSON.parse(localStorage.getItem(key)); } catch { return null; } };
const write = (key, value) => { try { value ? localStorage.setItem(key, JSON.stringify(value)) : localStorage.removeItem(key); } catch { /* private mode: the link still carries the pass */ } };
const valid = p => !!p && /^order_[A-Za-z0-9]+$/.test(p.orderId || '') && /^[a-f0-9]{64}$/.test(p.key || '');

export const savedPass = () => { const p = read(PASS); return valid(p) ? p : null; };
export const unpaidOrder = () => { const p = read(ORDER); return valid(p) ? p : null; };
export const savePass = p => { write(PASS, { orderId: p.orderId, key: p.key }); write(ORDER, null); };
export const forgetPass = () => { write(PASS, null); write(ORDER, null); };
export const fileUrl = (p, subject, download) => `/api/pack/file?subject=${subject}&order=${p.orderId}&key=${p.key}${download ? '&download=1' : ''}`;
export const passLink = p => `${PAGE}#${p.orderId}.${p.key}`;
export function passFromHash(hash) { const [orderId, key] = String(hash || '').replace(/^#/, '').split('.'); const p = { orderId, key }; return valid(p) ? p : null; }

export async function api(path, body) {
  const response = await fetch('/api/pack/' + path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
  const data = await response.json().catch(() => ({}));
  if (!response.ok) { const error = new Error(data.error || 'Something went wrong. Please try again.'); error.status = response.status; throw error; }
  return data;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
// UPI payments can take a few seconds to be confirmed.
export async function waitUntilPaid(order, tries = 20) {
  for (let i = 0; i < tries; i += 1) {
    try { const now = await api('status', order); if (now.status === 'paid') return true; if (now.status === 'refunded') return false; } catch { /* network drop while coming back from the UPI app */ }
    await wait(i < 5 ? 1500 : 3000);
  }
  return false;
}
// One tap: makes the order, then moves the whole page to Razorpay. Razorpay's pop-up does not open inside
// the Instagram and Facebook browsers, so it is not used. Razorpay sends the buyer back to /pack.html:
// paid through /api/pack/return, cancelled with ?pay=cancelled.
export function checkoutFields(order, origin) {
  return {
    key_id: order.keyId, order_id: order.orderId, amount: order.amount, currency: 'INR',
    name: 'Toppers Books', description: 'Maths + Science Revision Pack (PDF)',
    callback_url: origin + '/api/pack/return', cancel_url: origin + PAGE + '?pay=cancelled'
  };
}
let shown = 0;
export async function buy({ say, busy }) {
  busy(true); say('Opening Razorpay…');
  try {
    const order = await api('order', unpaidOrder() || {}), pass = { orderId: order.orderId, key: order.key };
    if (order.paid) { savePass(pass); location.assign(passLink(pass)); if (location.pathname.startsWith('/pack')) location.reload(); return; }
    write(ORDER, pass);
    shown = Math.max(shown, price() * 100);
    // Never send someone to pay more than the page showed.
    if (order.amount > shown) { shown = order.amount; busy(false); say(`The offer has ended. The price is now ₹${order.amount / 100}. Press the button again to continue.`); return; }
    // Coming back with the phone's Back button restores this page as it was left: check the payment afresh.
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    const form = document.createElement('form'); form.method = 'POST'; form.action = 'https://api.razorpay.com/v1/checkout/embedded';
    for (const [name, value] of Object.entries(checkoutFields(order, location.origin))) { const i = document.createElement('input'); i.type = 'hidden'; i.name = name; i.value = value; form.append(i); }
    document.body.append(form); form.submit();
  } catch (error) { busy(false); say(error.message); }
}

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

// The price, with the regular one cut and a countdown while the offer is on.
export function priceBox() {
  const w = el('div', 'pkp'), line = el('p', 'pkp-l'), time = el('div', 'pkp-t');
  const draw = () => {
    const on = offerOn(), cut = el('s', '', '₹' + OFFER.regular); cut.setAttribute('aria-label', 'Regular price ₹' + OFFER.regular);
    line.replaceChildren(...(on ? [cut] : []), el('b', '', '₹' + price()), el('span', '', 'for both PDFs')); w.replaceChildren(line);
    if (!on) return false;
    time.replaceChildren(el('p', '', OFFER.name + ' ends in'), ...timeLeft().map(([, unit]) => { const c = el('span'); c.append(el('b'), el('i', '', unit)); return c; }));
    w.append(time); return true;
  };
  const tick = () => { timeLeft().forEach(([n], i) => { const b = time.querySelectorAll('b')[i], t = String(n).padStart(2, '0'); if (b.textContent !== t) b.textContent = t; }); };
  if (draw()) { tick(); const every = setInterval(() => { if (!w.isConnected) return clearInterval(every); if (offerOn()) return tick(); clearInterval(every); draw(); showPrice(); }, 1000); }
  return w;
}
const picture = (src, cls, w, h) => { const i = el('img', cls); i.src = '/assets/pack/' + src; i.alt = ''; i.width = w; i.height = h; return i; };
const art = () => [picture('side-science.webp', 'pks-1', 300, 424), picture('side-maths.webp', 'pks-2', 300, 424), picture('tarun-small.webp', 'pks-me', 216, 342)];
const inside = () => { const u = el('ul', 'pks-l'); for (const t of ['Important key lines', 'Easy tricks', 'PYQs with answers', 'Case based questions']) u.append(el('li', '', t)); return u; };

const styles = () => { if (document.querySelector('link[href*="/pack.css"]')) return; const css = el('link'); css.rel = 'stylesheet'; css.href = '/assets/pack.css?v=7'; document.head.append(css); };
// Small moving card, same style as the earlier Revision Batch one: the teacher doodle rises behind it and nods.
function movingCard() {
  const LINES = [...(offerOn() ? [OFFER.name] : []), 'Important questions', 'Easy tricks', 'PYQs with answers'];
  const pill = el('a', 'pk-pill'); pill.href = PAGE; pill.hidden = true;
  pill.setAttribute('aria-label', 'Maths + Science Revision Pack, ₹' + price() + '. See what is inside');
  const me = el('span', 'pk-me'), up = el('span'), card = el('span', 'pk-card'), text = el('span', 'pk-t'), line = el('span', '', LINES[0]);
  const tag = el('span', 'pk-tag'); if (offerOn()) tag.append(el('s', '', '₹' + OFFER.regular)); tag.append(el('b', '', '₹' + price()));
  text.append(el('b', '', 'Maths + Science'), line); card.append(text, tag); me.append(up);
  pill.append(me, el('span', 'pk-hi', 'See inside'), card); document.body.append(pill);
  let turn, still, small;
  // The picture loads only when the card is first shown, so it never slows the page's start.
  const show = () => {
    if (!up.firstChild) { const face = el('img'); face.src = '/assets/pack/tarun-small.webp'; face.alt = ''; face.width = 108; face.height = 171; up.append(face); }
    // On phones only a small price strip stays after his first round, so forms and buttons under the card can be used (.pk-mini).
    pill.hidden = false; pill.classList.remove('pk-mini'); clearInterval(turn); clearTimeout(small); small = setTimeout(() => pill.classList.add('pk-mini'), 7200);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0; turn = setInterval(() => { i = (i + 1) % LINES.length; line.textContent = LINES[i]; line.classList.remove('pk-new'); void line.offsetWidth; line.classList.add('pk-new'); }, 3500);
  };
  // He ducks behind the card while the page scrolls, so the page stays readable.
  addEventListener('scroll', () => { pill.classList.add('pk-low'); clearTimeout(still); still = setTimeout(() => pill.classList.remove('pk-low'), 1200); }, { passive: true });
  const rest = () => { pill.hidden = true; clearInterval(turn); clearTimeout(small); };
  // Home already opens with the pack, so there he waits until that part has scrolled away.
  let watch;
  const showPill = () => {
    const top = document.querySelector('[data-hero=pack]:not([hidden])');
    if (!top) return show();
    watch ||= new IntersectionObserver(e => e.at(-1).isIntersecting ? rest() : show(), { rootMargin: '-50% 0px 0px' }); // the lower half of the screen, where the card sits
    watch.disconnect(); watch.observe(top);
  };
  return { pill, showPill, rest };
}

function popup() {
  if (savedPass()) return; // already bought: assets/nav.js names the tab "My Revision Pack"
  styles();

  const d = el('dialog', 'pk'); d.setAttribute('aria-labelledby', 'pk-h');
  const x = el('button', 'pk-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
  const top = el('div', 'pks-t'), h = el('h2', '', 'Maths + Science'); h.id = 'pk-h';
  top.append(h, el('p', '', 'Class 10 Revision Pack'), ...art());
  const b = el('div', 'pk-b'), pay = el('div');
  // Opens the pack page, never Razorpay: visitors see what is inside first and pay from there.
  const go = el('a', 'pk-go', 'See what is inside'); go.href = PAGE;
  const more = el('p', 'pk-more'), mine = el('a', '', 'Already paid?'); mine.href = PAGE + '#restore'; more.append(mine);
  pay.append(priceBox(), go, more); b.append(inside(), pay);
  d.append(top, b, x); document.body.append(d);

  const { showPill, rest } = movingCard();
  const open = () => { rest(); if (!d.open) d.showModal(); go.focus({ preventScroll: true }); };
  d.onclose = showPill;
  x.onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); };

  const reload = performance.getEntriesByType?.('navigation')[0]?.type === 'reload';
  let seen = false; try { seen = !!sessionStorage.getItem(SEEN); } catch { /* show it */ }
  if (seen && !reload) return showPill();
  // Wait for the book intro, and never cover a sign-in, payment or reader window.
  const first = () => {
    if (document.documentElement.classList.contains('tb-intro-on') || document.querySelector('dialog[open]') || document.hidden) return setTimeout(first, 1000);
    try { sessionStorage.setItem(SEEN, '1'); } catch { /* shows again next page */ }
    open();
  };
  setTimeout(first, 1200);
}

// Banner beside an open free PDF: at the side on computers, after the last page on phones,
// where the moving card also leads to the pack page.
function banner() {
  if (savedPass()) return;
  styles();
  const root = document.documentElement, a = el('aside', 'pks'), top = el('div', 'pks-t'), b = el('div', 'pks-b'), x = el('button', 'pks-x', '×');
  a.setAttribute('aria-label', 'Maths + Science Revision Pack'); x.type = 'button'; x.setAttribute('aria-label', 'Close banner');
  top.append(el('h2', '', 'Maths + Science'), el('p', '', 'Class 10 Revision Pack'), ...art(), x);
  const go = el('a', 'pk-go', 'See what is inside'); go.href = PAGE;
  b.append(inside(), priceBox(), go); a.append(top, b); document.getElementById('main').append(a);
  root.classList.add('pks-on'); x.onclick = () => { root.classList.remove('pks-on'); a.remove(); };
  const { pill, showPill } = movingCard(); pill.classList.add('pk-read'); showPill();
  new IntersectionObserver(e => pill.classList.toggle('pk-end', e[0].isIntersecting)).observe(a);
}

// Every other page: only the moving card. assets/nav.js calls this.
export function cardOnly() {
  if (savedPass()) return;
  api('config').then(c => { setNow(c.now); if (!c.open) return; styles(); movingCard().showPill(); }).catch(() => {});
}

// Home: the pack is the first thing on the page while its offer runs, then the book takes the place back.
if (typeof document !== 'undefined' && document.getElementById('hero-price')) {
  const hero = () => document.querySelectorAll('[data-hero]').forEach(e => { e.hidden = (e.dataset.hero === 'pack') !== offerOn(); });
  hero(); document.getElementById('hero-price').replaceChildren(priceBox());
  api('config').then(c => { setNow(c.now); hero(); }).catch(() => {});
}
if (typeof document !== 'undefined' && document.body?.dataset.packPopup !== undefined) {
  api('config').then(c => { setNow(c.now); if (c.open) popup(); }).catch(() => {});
}
if (typeof document !== 'undefined' && document.body?.dataset.packBanner !== undefined) {
  api('config').then(c => { setNow(c.now); if (c.open) banner(); }).catch(() => {});
}
