// Toppers Books: revision batch promo. Adds the "Revision batch" tab, a pop-up and a small reminder button.
// CHANGE SETTINGS HERE ONLY. batch.html reads the same values.
// <script data-promo="...">: popup = tab + pop-up + reminder button, tab = menu tab only,
// strip = one line inside the PDF viewer that scrolls away with the page.
window.TBBatch = {
  examDate: '2027-02-16',        // first day of CBSE Class 10 boards
  whatsapp: '918384871987',
  fee: '',                       // e.g. '₹1,999 per month'. Empty = "Ask on WhatsApp"
  page: '/batch.html',
  popupAfterSeconds: 8,
  showAgainAfterHours: 24
};
(() => {
  const MODE = document.currentScript?.dataset.promo || 'popup';
  const C = window.TBBatch, KEY = 'tb-batch-promo';
  // Whole days left, counted on the Indian calendar whatever the phone's time zone is.
  C.daysLeft = () => {
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
    return Math.round((Date.parse(C.examDate) - Date.parse(today)) / 864e5);
  };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const daysText = n => n === 1 ? 'day left' : 'days left';

  function start() {
    const onPage = document.body.classList.contains('batch-body');
    if (C.daysLeft() <= 0) return;                       // boards have started: show nothing
    const nav = document.getElementById('nav-links');
    if (nav && !nav.querySelector(`[href="${C.page}"]`)) { const a = el('a', '', 'Revision batch'); a.href = C.page; nav.append(a); }
    if (onPage || MODE === 'tab') return;

    const css = el('style'); css.textContent = `
.tbp{border:0;padding:0;width:min(440px,calc(100vw - 32px));border-radius:20px;background:#FFFDF8;color:#2D2752;font-family:Inter,system-ui,sans-serif;box-shadow:0 24px 70px #2D275266}
.tbp::backdrop{background:#2D2752a6}
.tbp-top{display:flex;align-items:center;gap:16px;background:#2D2752;color:#fff;padding:22px 60px 22px 24px}
.tbp-n{font:800 66px/1 Poppins,sans-serif;color:#F9C45C;font-variant-numeric:tabular-nums}
.tbp-top p{margin:0;font-size:16px;line-height:1.4}
.tbp-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:transparent;color:#fff;font-size:26px;line-height:1;cursor:pointer}.tbp-x:hover{background:#ffffff24}
.tbp-b{padding:22px 24px 24px}.tbp h2{font:700 24px/1.25 Poppins,sans-serif;margin:0 0 8px;letter-spacing:-.3px;color:#2D2752}.tbp-b p{margin:0 0 18px;font-size:16px;line-height:1.55;color:#5F5A7A}
.tbp-go{display:block;text-align:center;text-decoration:none;background:#F9C45C;color:#2D2752;font:600 16px/1.3 Poppins,sans-serif;padding:15px;border-radius:12px;box-shadow:0 3px 0 #D9A23E}.tbp-go:hover{background:#FFD27A}
.tbp-no{display:block;width:100%;min-height:44px;margin-top:10px;border:0;background:none;color:#5F5A7A;font:500 15px Inter,sans-serif;cursor:pointer}.tbp-no:hover{color:#2D2752}
.tbp-pill{position:fixed;left:16px;bottom:16px;z-index:15;display:flex;align-items:center;min-height:44px;gap:8px;padding:8px 16px;border-radius:999px;background:#2D2752;color:#fff;text-decoration:none;font:600 14px/1.3 Poppins,sans-serif;box-shadow:0 6px 20px #2D275259}.tbp-pill b{color:#F9C45C;font-size:18px}
.tbp-strip{display:block;max-width:820px;margin:0 auto 16px;padding:12px 16px;border-radius:10px;background:#F9C45C;color:#2D2752;text-align:center;font:600 15px/1.4 Poppins,sans-serif}
.tbp :focus-visible,.tbp-pill:focus-visible{outline:3px solid #ED5B2C;outline-offset:2px}
@media print{.tbp,.tbp-pill,.tbp-strip{display:none}}`;
    document.head.append(css);

    if (MODE === 'strip') {
      const n = C.daysLeft(), a = el('a', 'tbp-strip', `${n} ${daysText(n)} for Class 10 boards. Join the online revision batch →`); a.href = C.page;
      return document.getElementById('main')?.prepend(a);
    }
    const pill = () => {
      if (document.querySelector('.tbp-pill')) return;
      const n = C.daysLeft(), a = el('a', 'tbp-pill'); a.href = C.page;
      a.append(el('b', '', String(n)), el('span', '', `${daysText(n)} · Join revision batch`)); document.body.append(a);
    };
    let last = 0; try { last = +localStorage.getItem(KEY) || 0; } catch {}
    if (Date.now() - last < C.showAgainAfterHours * 36e5) return pill();

    const show = () => {
      // Never cover a payment, sign-in or book reader window that is already open.
      if (document.querySelector('dialog[open]') || document.hidden) return setTimeout(show, 5000);
      const n = C.daysLeft(); if (n <= 0) return;
      const d = el('dialog', 'tbp'); d.setAttribute('aria-labelledby', 'tbp-h');
      const top = el('div', 'tbp-top'); top.append(el('span', 'tbp-n', String(n)), el('p', '', `${daysText(n)} for CBSE Class 10 boards`));
      const x = el('button', 'tbp-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
      const b = el('div', 'tbp-b'), h = el('h2', '', 'Revise Maths and Science live with us'); h.id = 'tbp-h';
      const go = el('a', 'tbp-go', 'See the online batch'); go.href = C.page;
      const no = el('button', 'tbp-no', 'Not now, take me to the PDFs'); no.type = 'button';
      if (!/downloads/.test(location.pathname)) no.textContent = 'Not now';
      b.append(h, el('p', '', 'Online revision batch with Tarun Gupta. Take a demo class first, then decide.'), go, no);
      d.append(top, x, b); document.body.append(d);
      x.onclick = no.onclick = () => d.close();
      d.onclick = e => { if (e.target === d) d.close(); };
      d.onclose = () => { d.remove(); pill(); };
      try { localStorage.setItem(KEY, Date.now()); } catch {}
      d.showModal(); go.focus();
    };
    setTimeout(show, C.popupAfterSeconds * 1000);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
