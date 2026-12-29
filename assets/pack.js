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
let razorpay;
const loadCheckout = () => razorpay ||= new Promise((resolve, reject) => {
  if (window.Razorpay) return resolve();
  const s = document.createElement('script'); s.src = 'https://checkout.razorpay.com/v1/checkout.js'; s.onload = resolve;
  s.onerror = () => { razorpay = null; s.remove(); reject(new Error('Razorpay could not load. Check your internet and try again.')); }; document.head.append(s);
});

// One tap: makes the order, opens Razorpay, then goes to the PDF.
export async function buy({ say, busy, onOpen = () => {}, onReturn = () => {} }) {
  const open = p => { savePass(p); location.assign(passLink(p)); if (location.pathname.startsWith('/pack')) location.reload(); };
  const unsure = 'Your payment is not confirmed yet. If money was deducted, do not pay again: open this page in a few minutes and your pack will be here.';
  busy(true); say('Opening Razorpay…');
  try {
    const [order] = await Promise.all([api('order', unpaidOrder() || {}), loadCheckout()]);
    if (order.paid) return open(order);
    const pass = { orderId: order.orderId, key: order.key }; write(ORDER, pass);
    let paid = false;
    const checkout = new window.Razorpay({
      key: order.keyId, order_id: order.orderId, amount: order.amount, currency: 'INR',
      name: 'Toppers Books', description: 'Maths + Science Revision Pack (PDF)', theme: { color: '#6458A4' },
      handler: async () => { paid = true; onReturn(); busy(true); say('Payment received. Opening your pack…'); if (await waitUntilPaid(pass)) open(pass); else { busy(false); say(unsure); } },
      modal: { ondismiss: async () => {
        if (paid) return; onReturn(); say('Checking your payment…');
        // Closed by hand, or came back from the UPI app after paying.
        const now = await api('status', pass).catch(() => ({}));
        if (now.status === 'paid') return open(pass);
        if (now.status === 'pending') { if (await waitUntilPaid(pass)) return open(pass); busy(false); return say(unsure); }
        busy(false); say(now.started ? unsure : 'Payment was not completed. You can try again.');
      } }
    });
    onOpen(); checkout.open();
  } catch (error) { onReturn(); busy(false); say(error.message); }
}

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

function popup() {
  const nav = document.getElementById('nav-links');
  const link = el('a', '', '₹99 Revision Pack'); link.href = PAGE; nav?.append(link);
  if (savedPass()) { link.textContent = 'My Revision Pack'; return; }
  const css = el('link'); css.rel = 'stylesheet'; css.href = '/assets/pack.css?v=1'; document.head.append(css);

  const d = el('dialog', 'pk'); d.setAttribute('aria-labelledby', 'pk-h');
  const x = el('button', 'pk-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
  const pic = el('img', 'pk-pic'); pic.src = '/assets/pack/revision-pack-thumb.webp'; pic.alt = ''; pic.width = 1200; pic.height = 630;
  const b = el('div', 'pk-b'), h = el('h2', '', 'Important key lines, easy tricks and PYQs'); h.id = 'pk-h';
  const go = el('button', 'pk-go', 'Pay ₹99 and get both PDFs'); go.type = 'button';
  const note = el('p', 'pk-note'); note.setAttribute('role', 'status');
  const more = el('p', 'pk-more'), mine = el('a', '', 'Already paid?');
  mine.href = PAGE + '#restore';
  const look = el('a', '', 'See real pages'); look.href = PAGE + '#pages'; more.append(look, mine);
  b.append(h, el('p', 'pk-l', 'Class 10 Maths and Science. Important questions of every chapter that can come in your board exam. Plus case based and assertion reason questions.'), go, note, more);
  d.append(pic, b, x); document.body.append(d);

  const pill = el('button', 'pk-pill'); pill.type = 'button'; pill.append(el('b', '', '₹99'), el('span', '', 'Maths + Science')); pill.hidden = true; document.body.append(pill);
  const open = () => { pill.hidden = true; if (!d.open) d.showModal(); go.focus({ preventScroll: true }); };
  let paying = false;
  d.onclose = () => { if (!paying) pill.hidden = false; };
  x.onclick = () => d.close(); d.onclick = e => { if (e.target === d) d.close(); }; pill.onclick = open;
  // The pop-up closes while Razorpay is open: a modal dialog would sit on top of it.
  go.onclick = () => buy({ say: t => { note.textContent = t; }, busy: on => { go.disabled = on; }, onOpen: () => { paying = true; d.close(); }, onReturn: () => { paying = false; open(); } });

  const reload = performance.getEntriesByType?.('navigation')[0]?.type === 'reload';
  let seen = false; try { seen = !!sessionStorage.getItem(SEEN); } catch { /* show it */ }
  if (seen && !reload) { pill.hidden = false; return; }
  // Wait for the book intro, and never cover a sign-in, payment or reader window.
  const first = () => {
    if (document.documentElement.classList.contains('tb-intro-on') || document.querySelector('dialog[open]') || document.hidden) return setTimeout(first, 1000);
    try { sessionStorage.setItem(SEEN, '1'); } catch { /* shows again next page */ }
    open();
  };
  setTimeout(first, 1200);
}

if (typeof document !== 'undefined' && document.body?.dataset.packPopup !== undefined) {
  api('config').then(c => { if (c.open) popup(); }).catch(() => {});
}
