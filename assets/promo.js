// Toppers Books: revision batch promo. Adds the "Revision batch" tab, a pop-up and a small reminder button.
// CHANGE SETTINGS HERE ONLY. batch.html reads the same values.
// <script data-promo="...">: popup = tab + pop-up + reminder button, tab = menu tab only,
// strip = one line inside the PDF viewer that scrolls away with the page.
window.TBBatch = {
  examDate: '2027-02-16',        // first day of CBSE Class 10 boards
  batchStart: '2026-12-28',      // day 1 of the 50-day plan
  whatsapp: '918384871987',
  regularFee: '₹4,000',          // shown on its own once the offer is over
  offerFee: '₹1,999',
  offerTill: '2026-12-25',       // last day of the offer, until midnight in India. The offer then ends by itself
  feeFor: 'for the full 50-day batch',
  page: '/batch.html',
  popupAfterSeconds: 1.2         // counted after the book-opening intro finishes
};
(() => {
  const MODE = document.currentScript?.dataset.promo || 'popup';
  const C = window.TBBatch, KEY = 'tb-batch-popup';
  // Whole days left, counted on the Indian calendar whatever the phone's time zone is.
  C.today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  C.daysLeft = () => Math.round((Date.parse(C.examDate) - Date.parse(C.today())) / 864e5);
  C.offerMs = () => Date.parse(C.offerTill + 'T23:59:59+05:30') - new Date().getTime();
  C.offerOn = () => C.offerMs() > 0;
  C.fee = () => C.offerOn() ? C.offerFee : C.regularFee;
  C.offerDate = () => new Date(C.offerTill + 'T12:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  C.clock = () => { const s = Math.max(0, Math.floor(C.offerMs() / 1000)), p = v => String(v).padStart(2, '0'); return `${p(Math.floor(s / 3600))}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}`; };
  C.chat = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
  C.joinText = 'Namaste, I saw the 50-day revision batch on your website.\nI want to join for Class 10 Maths and Science.\nMy name: ';
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const daysText = n => n === 1 ? 'day left' : 'days left';

  // Two sheets with real CBSE questions, a red pen circle and a tick.
  C.papers = () => {
    const w = el('div', 'tbq'); w.setAttribute('aria-hidden', 'true');
    const sheet = (cls, subject, no, q, year) => {
      const s = el('div', 'tbq-s ' + cls), h = el('div', 'tbq-h'); h.append(el('b', '', subject), el('span', '', year));
      const p = el('p'); p.append(el('b', '', no), document.createTextNode(q)); s.append(h, p, el('i'), el('i'), el('i')); w.append(s); return s;
    };
    sheet('tbq-2', 'SCIENCE', 'Q. ', 'How are covalent bonds formed?', 'CBSE 2020');
    const front = sheet('tbq-1', 'MATHS', 'Q. ', 'Prove that √5 is an irrational number.', 'CBSE 2026');
    front.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 60 48" fill="none" stroke="#D8342B" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 27 21 42 55 5"/></svg>');
    const me = el('img', 'tbq-me'); me.src = '/assets/brand/tarun-gupta.webp'; me.alt = ''; me.width = 400; me.height = 634; w.append(me);
    return w;
  };
  C.papersCss = `
.tbq{position:relative;width:286px;height:290px;flex:none}
.tbq-s{position:absolute;width:158px;height:186px;padding:12px;background:#FFFEFA;color:#25213F;border-radius:4px;box-shadow:0 10px 26px #0f0a2e59;text-align:left}
.tbq-1{left:0;top:62px;transform:rotate(-6deg)}.tbq-2{left:38px;top:6px;transform:rotate(5deg);background:#EDE9DF}
.tbq-h{display:flex;justify-content:space-between;border-bottom:1.5px solid #25213F;padding-bottom:5px;margin-bottom:8px;font:11px/1.4 Georgia,'Times New Roman',serif;white-space:nowrap}
.tbq .tbq-s p{margin:0 26px 12px 0;font:15px/1.4 Georgia,'Times New Roman',serif;color:#25213F}
.tbq-s i{display:block;height:1px;background:#C9D3E6;margin-top:13px}.tbq svg{position:absolute;left:16px;bottom:12px;width:44px}
.tbq-me{position:absolute;right:0;bottom:0;width:180px;height:auto;filter:drop-shadow(0 6px 14px #0f0a2e66)}`;

  function start() {
    const onPage = document.body.classList.contains('batch-body');
    if (C.daysLeft() <= 0) return;                       // boards have started: show nothing
    const nav = document.getElementById('nav-links');
    if (nav && !nav.querySelector(`[href="${C.page}"]`)) { const a = el('a', '', 'Revision batch'); a.href = C.page; nav.append(a); }
    if (onPage || MODE === 'tab') return;

    const css = el('style'); css.textContent = C.papersCss + `
.tbp{border:0;padding:0;width:min(780px,calc(100vw - 28px));max-height:calc(100dvh - 24px);border-radius:22px;background:#FFFDF8;color:#2D2752;font-family:Inter,system-ui,sans-serif;box-shadow:0 24px 70px #1a143d80;overflow:auto}
.tbp[open]{animation:tbp-in .35s cubic-bezier(.2,.8,.3,1)}@keyframes tbp-in{from{opacity:0;transform:translateY(24px)}}
.tbp::backdrop{background:#1f1942b8}
.tbp-g{display:grid;grid-template-columns:330px 1fr}
.tbp-top{background:#2D2752;color:#fff;padding:30px 22px 0;display:flex;flex-direction:column;justify-content:space-between;align-items:center;gap:22px}
.tbp-c{display:flex;align-items:center;gap:14px;align-self:stretch}
.tbp-n{font:800 80px/.95 Poppins,sans-serif;color:#F9C45C;font-variant-numeric:tabular-nums;min-width:1.2em}
.tbp-c p{margin:0;font-size:17px;line-height:1.35}
.tbp-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:#F0EEF7;color:#2D2752;font-size:26px;line-height:1;cursor:pointer;z-index:1}.tbp-x:hover{background:#E0DCEE}
.tbp-b{padding:34px 30px 24px}.tbp h2{font:700 29px/1.18 Poppins,sans-serif;margin:0 40px 10px 0;letter-spacing:-.5px;color:#2D2752}.tbp-b>p{margin:0;font-size:16px;line-height:1.5;color:#5F5A7A}
.tbp-f{margin:20px 0 18px;padding:14px 18px;border-radius:14px;background:#FFF1D0}
.tbp-pr{display:flex;align-items:baseline;gap:12px;font-family:Poppins,sans-serif}.tbp-pr s{font-size:21px;font-weight:600;color:#6b6480;text-decoration-color:#D8342B;text-decoration-thickness:3px}.tbp-pr b{font-size:42px;line-height:1.1;font-weight:800}
.tbp-f p{margin:2px 0 0;font-size:15px;line-height:1.45;color:#4b4568}.tbp-f time{font-weight:700;color:#B3261E;font-variant-numeric:tabular-nums}
.tbp-go{display:block;text-align:center;text-decoration:none;background:#1C7A4A;color:#fff;font:600 17px/1.3 Poppins,sans-serif;padding:16px;border-radius:12px}.tbp-go:hover{background:#166440}
.tbp-pl{display:block;text-align:center;padding:13px 0 0;min-height:44px;box-sizing:border-box;color:#4E448A;font:600 16px/1.3 Poppins,sans-serif}
.tbp-pill{position:fixed;left:16px;bottom:16px;z-index:15;display:flex;align-items:center;min-height:44px;gap:8px;padding:8px 16px;border-radius:999px;background:#2D2752;color:#fff;text-decoration:none;font:600 14px/1.3 Poppins,sans-serif;box-shadow:0 6px 20px #2D275259}.tbp-pill b{color:#F9C45C;font-size:18px}
.tbp-strip{display:block;max-width:820px;margin:0 auto 16px;padding:12px 16px;border-radius:10px;background:#F9C45C;color:#2D2752;text-align:center;font:600 15px/1.4 Poppins,sans-serif}
.tbp :focus-visible,.tbp-pill:focus-visible{outline:3px solid #ED5B2C;outline-offset:2px}
@media(max-width:700px){.tbp-g{grid-template-columns:minmax(0,1fr)}.tbp-top{flex-direction:row;padding:18px 14px 0 20px;gap:0;align-items:flex-end;overflow:hidden}.tbp-c{display:block;align-self:center;flex:1}.tbp-n{font-size:64px}.tbp-c p{font-size:15px;margin-top:6px}.tbp .tbq{zoom:.74;margin-right:0}.tbp-x{background:#2D2752;color:#fff;top:6px;right:6px}.tbp-x:hover{background:#3A3368}.tbp-b{padding:20px 20px 12px}.tbp h2{font-size:24px;margin-right:0}.tbp-f{margin:14px 0}.tbp-pr b{font-size:38px}}
@media(max-width:700px) and (max-height:700px){.tbp-top{padding-top:10px}.tbp .tbq{zoom:.62}.tbp-b{padding:14px 20px 6px}.tbp-b>p{font-size:15px}.tbp-f{padding:8px 16px;margin:10px 0}.tbp-go{padding:14px}}
@media(prefers-reduced-motion:reduce){.tbp[open]{animation:none}}
@media print{.tbp,.tbp-pill,.tbp-strip{display:none}}`;
    document.head.append(css);

    if (MODE === 'strip') {
      const n = C.daysLeft(), a = el('a', 'tbp-strip', `${n} ${daysText(n)} for Class 10 boards. Join the 50-day revision batch →`); a.href = C.page;
      return document.getElementById('main')?.prepend(a);
    }
    const pill = () => {
      if (document.querySelector('.tbp-pill')) return;
      const n = C.daysLeft(), a = el('a', 'tbp-pill'); a.href = C.page;
      a.append(el('b', '', String(n)), el('span', '', `${daysText(n)} · Join revision batch`)); document.body.append(a);
    };
    // Every time the site is opened or reloaded. Moving between pages in the same visit shows only the button.
    const reload = performance.getEntriesByType?.('navigation')[0]?.type === 'reload';
    try { if (sessionStorage.getItem(KEY) && !reload) return pill(); } catch {}

    const show = () => {
      // Wait for the opening intro, and never cover a payment, sign-in or book reader window.
      if (document.documentElement.classList.contains('tb-intro-on') || document.querySelector('dialog[open]') || document.hidden) return setTimeout(show, 1000);
      const n = C.daysLeft(); if (n <= 0) return;
      const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const d = el('dialog', 'tbp'); d.setAttribute('aria-labelledby', 'tbp-h');
      const top = el('div', 'tbp-top'), c = el('div', 'tbp-c'), num = el('span', 'tbp-n', calm ? String(n) : '0');
      c.append(num, el('p', '', `${daysText(n)} for Class 10 boards`)); top.append(c, C.papers());
      const x = el('button', 'tbp-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
      const b = el('div', 'tbp-b'), h = el('h2', '', '50-day Maths and Science revision'); h.id = 'tbp-h';
      const f = el('div', 'tbp-f'), pr = el('div', 'tbp-pr'), till = el('p');
      const price = () => {
        pr.replaceChildren(); if (C.offerOn()) { const s = el('s', '', C.regularFee); s.setAttribute('aria-label', 'Regular fee ' + C.regularFee); pr.append(s); }
        pr.append(el('b', '', C.fee()));
        till.replaceChildren(); if (C.offerOn()) { const t = el('time', '', C.clock()); till.append(`Offer till ${C.offerDate()}. Ends in `, t); }
      };
      price(); f.append(pr, el('p', '', C.feeFor), till);
      const go = el('a', 'tbp-go', 'Join on WhatsApp'); go.href = C.chat(C.joinText); go.target = '_blank'; go.rel = 'noopener';
      const pl = el('a', 'tbp-pl', 'See the 50-day plan'); pl.href = C.page + '#plan';
      b.append(h, el('p', '', 'Live online classes with Tarun Gupta. All chapters, board questions and sample papers.'), f, go, pl);
      const g = el('div', 'tbp-g'); g.append(top, b); d.append(g, x); document.body.append(d);
      const tick = setInterval(() => { const t = till.querySelector('time'); if (t && C.offerOn()) t.textContent = C.clock(); else if (t) price(); }, 1000);
      x.onclick = () => d.close();
      d.onclick = e => { if (e.target === d) d.close(); };
      d.onclose = () => { clearInterval(tick); d.remove(); pill(); };
      try { sessionStorage.setItem(KEY, '1'); } catch {}
      d.showModal(); d.scrollTop = 0; go.focus({ preventScroll: true });
      if (!calm) { let i = 0; const up = setInterval(() => { i = Math.min(n, i + Math.ceil(n / 28)); num.textContent = i; if (i === n) clearInterval(up); }, 35); }
    };
    setTimeout(show, C.popupAfterSeconds * 1000);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
