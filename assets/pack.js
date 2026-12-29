// ₹99 pack: pop-up, Razorpay checkout and the buyer's pass.
// Index and Free PDFs load this with <body data-pack-popup>; /pack.html uses the same functions.
// Nothing shows until the server says the pack is open (live Razorpay keys + PDF uploaded from /admin.html).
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
export async function buy({ say, busy }) {
  busy(true); say('Opening Razorpay…');
  try {
    const order = await api('order', unpaidOrder() || {}), pass = { orderId: order.orderId, key: order.key };
    if (order.paid) { savePass(pass); location.assign(passLink(pass)); if (location.pathname.startsWith('/pack')) location.reload(); return; }
    write(ORDER, pass);
    // Coming back with the phone's Back button restores this page as it was left: check the payment afresh.
    addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
    const form = document.createElement('form'); form.method = 'POST'; form.action = 'https://api.razorpay.com/v1/checkout/embedded';
    for (const [name, value] of Object.entries(checkoutFields(order, location.origin))) { const i = document.createElement('input'); i.type = 'hidden'; i.name = name; i.value = value; form.append(i); }
    document.body.append(form); form.submit();
  } catch (error) { busy(false); say(error.message); }
}

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

const styles = () => { const css = el('link'); css.rel = 'stylesheet'; css.href = '/assets/pack.css?v=4'; document.head.append(css); };
// Small moving card, same style as the earlier Revision Batch one: the teacher doodle rises behind it and nods.
function movingCard() {
  const LINES = ['Important questions', 'Easy tricks', 'PYQs with answers'];
  const pill = el('button', 'pk-pill'); pill.type = 'button'; pill.hidden = true;
  pill.setAttribute('aria-label', 'Maths + Science Revision Pack, ₹99. See what is inside');
  const me = el('span', 'pk-me'), up = el('span'), card = el('span', 'pk-card'), text = el('span', 'pk-t'), line = el('span', '', LINES[0]);
  text.append(el('b', '', 'Maths + Science'), line); card.append(text, el('b', 'pk-tag', '₹99')); me.append(up);
  pill.append(me, el('span', 'pk-hi', 'See inside'), card); document.body.append(pill);
  let turn, still;
  // The picture loads only when the card is first shown, so it never slows the page's start.
  const showPill = () => {
    if (!up.firstChild) { const face = el('img'); face.src = '/assets/pack/tarun-small.webp'; face.alt = ''; face.width = 108; face.height = 171; up.append(face); }
    pill.hidden = false; clearInterval(turn);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0; turn = setInterval(() => { i = (i + 1) % LINES.length; line.textContent = LINES[i]; line.classList.remove('pk-new'); void line.offsetWidth; line.classList.add('pk-new'); }, 3500);
  };
  // He ducks behind the card while the page scrolls, so the page stays readable.
  addEventListener('scroll', () => { pill.classList.add('pk-low'); clearTimeout(still); still = setTimeout(() => pill.classList.remove('pk-low'), 1200); }, { passive: true });
  return { pill, showPill, rest: () => { pill.hidden = true; clearInterval(turn); } };
}

function popup() {
  if (savedPass()) return; // already bought: assets/nav.js names the tab "My Revision Pack"
  styles();

  const d = el('dialog', 'pk'); d.setAttribute('aria-labelledby', 'pk-h');
  const x = el('button', 'pk-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
  const pic = el('img', 'pk-pic'); pic.src = '/assets/pack/revision-pack-thumb.webp'; pic.alt = ''; pic.width = 1200; pic.height = 630;
  const b = el('div', 'pk-b'), h = el('h2', '', 'Important key lines, easy tricks and PYQs'); h.id = 'pk-h';
  // Opens the pack page, never Razorpay: visitors see what is inside first and pay from there.
  const go = el('a', 'pk-go', 'See what is inside'); go.href = PAGE;
  const more = el('p', 'pk-more'), mine = el('a', '', 'Already paid?');
  mine.href = PAGE + '#restore';
  more.append(mine);
  b.append(h, el('p', 'pk-l', 'Class 10 Maths and Science. Important questions of every chapter that can come in your board exam. Plus case based and assertion reason questions.'), go, more);
  d.append(pic, b, x); document.body.append(d);

  const { pill, showPill, rest } = movingCard();
  const open = () => { rest(); if (!d.open) d.showModal(); go.focus({ preventScroll: true }); };
  d.onclose = showPill;
  x.onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; pill.setAttribute('aria-haspopup', 'dialog'); pill.onclick = open;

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
  const root = document.documentElement, a = el('aside', 'pks'), top = el('div', 'pks-t'), b = el('div', 'pks-b'), list = el('ul'), x = el('button', 'pks-x', '×');
  a.setAttribute('aria-label', 'Maths + Science Revision Pack'); x.type = 'button'; x.setAttribute('aria-label', 'Close banner');
  const img = (src, cls, w, h) => { const i = el('img', cls); i.src = '/assets/pack/' + src; i.alt = ''; i.width = w; i.height = h; return i; };
  top.append(el('h2', '', 'Maths + Science'), el('p', '', 'Class 10 Revision Pack'), img('side-science.webp', 'pks-1', 300, 424), img('side-maths.webp', 'pks-2', 300, 424), img('tarun-small.webp', 'pks-me', 216, 342), x);
  for (const t of ['Important key lines', 'Easy tricks', 'PYQs with answers', 'Case based questions']) list.append(el('li', '', t));
  const price = el('p', 'pks-p'); price.append(el('b', '', '₹99'), el('span', '', 'for both PDFs'));
  const go = el('a', 'pk-go', 'See what is inside'); go.href = PAGE;
  b.append(list, price, go); a.append(top, b); document.getElementById('main').append(a);
  root.classList.add('pks-on'); x.onclick = () => { root.classList.remove('pks-on'); a.remove(); };
  const { pill, showPill } = movingCard(); pill.classList.add('pk-read'); pill.onclick = () => location.assign(PAGE); showPill();
  new IntersectionObserver(e => pill.classList.toggle('pk-end', e[0].isIntersecting)).observe(a);
}

if (typeof document !== 'undefined' && document.body?.dataset.packPopup !== undefined) {
  api('config').then(c => { if (c.open) popup(); }).catch(() => {});
}
if (typeof document !== 'undefined' && document.body?.dataset.packBanner !== undefined) {
  api('config').then(c => { if (c.open) banner(); }).catch(() => {});
}
