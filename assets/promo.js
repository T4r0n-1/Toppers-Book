// Toppers Books: revision batch promo. Shows the banner beside free PDFs, and removes the "Revision batch" tab once the boards start.
// Its pop-up and small reminder button are switched off (showPopup), because the ₹99 pack has the pop-up now.
// CHANGE SETTINGS HERE ONLY. batch.html reads the same values.
// <script data-promo="...">: popup = pop-up + reminder button, tab = only the menu tab (written in each page),
// pdf = banner beside the PDF on computers; on phones the small card, plus the banner after the last page.
window.TBBatch = {
  examDate: '2027-02-16',        // first day of CBSE Class 10 boards
  batchStart: '2026-12-28',      // day 1 of the 50-day plan
  whatsapp: '918384871987',
  showPopup: false,              // true brings back the batch pop-up and the small moving card
  regularFee: '₹4,000',          // shown cut beside the offer fee, and on its own once the offer is over
  offerFee: '₹1,999',
  offerTill: null,               // no end date. A date like '2027-01-05' shows a countdown and ends the offer by itself at midnight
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
  C.offerMs = () => !C.offerTill ? Infinity : Date.parse(C.offerTill + 'T23:59:59+05:30') - new Date().getTime();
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

  // Tear-off calendar: yesterday's page flips away and today's number is under it.
  C.calendar = n => {
    const w = el('div', 'tbc'), sheet = v => { const s = el('div', 'tbc-s'); s.append(el('b', '', String(v)), el('span', '', daysText(v))); return s; };
    const exam = new Date(C.examDate + 'T12:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });
    w.append(el('div', 'tbc-h', `Boards ${exam}`), sheet(n));
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const old = sheet(n + 1); old.classList.add('tbc-old'); old.setAttribute('aria-hidden', 'true'); w.append(old);
      old.onanimationend = () => old.remove(); setTimeout(() => old.remove(), 2500);
    }
    return w;
  };
  C.calendarCss = `
.tbc{position:relative;width:138px;flex:none;border-radius:12px;background:#FFFEFA;color:#2D2752;text-align:center;box-shadow:0 5px 0 -1px #D9D3E6,0 10px 0 -3px #B9B1D2,0 18px 26px #0f0a2e66;perspective:500px}
.tbc::before,.tbc::after{content:"";position:absolute;z-index:2;top:-8px;width:8px;height:19px;border-radius:5px;background:#DCD7EA;box-shadow:inset -2px 0 #9F97BF}.tbc::before{left:30px}.tbc::after{right:30px}
.tbc-h{padding:14px 6px 7px;border-radius:12px 12px 0 0;background:#C2411A;color:#fff;font:600 14px/1.2 Poppins,sans-serif}
.tbc-s{padding:8px 0 11px;border-radius:0 0 12px 12px;background:#FFFEFA}.tbc-s b{display:block;font:800 68px/1 Poppins,sans-serif;letter-spacing:-2px;font-variant-numeric:tabular-nums}.tbc-s span{display:block;font:600 15px/1.2 Inter,system-ui,sans-serif;color:#4b4568}
.tbc-old{position:absolute;left:0;right:0;bottom:0;transform-origin:top;animation:tbc-flip .7s .8s ease-in both}@keyframes tbc-flip{70%{opacity:1}to{transform:rotateX(100deg);opacity:0}}
@media print{.tbc-old{display:none}}`;
  const ICONS = {
    pdf: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>',
    live: '<path d="M4 5h16v11H11l-4 4v-4H4zM8 9h8M8 12h5"/>',
    pen: '<path d="M4 20l1-5L16 4l4 4L9 19zM13 7l4 4"/>',
    clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'
  };
  C.points = [
    ['pdf', 'All important PDFs', 'Notes, diagrams, questions, PYQs'],
    ['live', 'Live interaction', 'Ask your doubts during the class'],
    ['pen', 'Proper answer format', 'What to write for 2, 3 and 5 marks'],
    ['clock', 'Exam tips and tricks', 'What to do first, how to save time']
  ];

  function start() {
    const onPage = document.body.classList.contains('batch-body');
    if (C.daysLeft() <= 0) {                             // boards have started: take the batch tab and cards away
      document.querySelectorAll(`.nav-links a[href="${C.page}"], [data-batch]`).forEach(a => a.remove()); return;
    }
    if (onPage || MODE === 'tab' || (MODE === 'popup' && !C.showPopup)) return;

    const css = el('style'); css.textContent = C.papersCss + C.calendarCss + `
.tbp{border:0;padding:0;width:min(780px,calc(100vw - 28px));max-height:calc(100dvh - 24px);border-radius:22px;background:#FFFDF8;color:#2D2752;font-family:Inter,system-ui,sans-serif;box-shadow:0 24px 70px #1a143d80;overflow:auto}
.tbp[open]{animation:tbp-in .35s cubic-bezier(.2,.8,.3,1)}@keyframes tbp-in{from{opacity:0;transform:translateY(24px)}}
.tbp::backdrop{background:#1f1942b8}
.tbp-top{display:grid;grid-template-columns:1fr auto auto;grid-template-rows:auto 1fr;column-gap:26px;background:#2D2752;color:#fff;padding:26px 60px 0 32px;overflow:hidden}
.tbp-t{grid-column:1;grid-row:1/3;align-self:center;padding-bottom:22px}.tbp .tbp-t h2{font:800 50px/1.02 Poppins,sans-serif;letter-spacing:-1.5px;margin:0 0 14px;color:#F9C45C}.tbp-t p{margin:0;font-size:17px;line-height:1.45;color:#E9E5F6}
.tbp .tbc{grid-column:2;grid-row:1/3;align-self:center;margin-bottom:22px}.tbp .tbq{grid-column:3;grid-row:1/3;align-self:end;zoom:.86}
.tbp-x{position:absolute;top:10px;right:10px;width:44px;height:44px;border:0;border-radius:50%;background:#F0EEF7;color:#2D2752;font-size:26px;line-height:1;cursor:pointer;z-index:1}.tbp-x:hover{background:#E0DCEE}
.tbp-b{display:grid;grid-template-columns:1.15fr 1fr;gap:30px;align-items:center;padding:24px 32px 18px}
.tbp-l{list-style:none;margin:0;padding:0;display:grid;gap:15px}.tbp-l li{display:grid;grid-template-columns:40px 1fr;gap:0 13px;align-items:center}.tbp-l svg{grid-row:1/3;width:40px;height:40px;padding:8px;box-sizing:border-box;border-radius:10px;background:#EEEAF8;fill:none;stroke:#4E448A;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.tbp-l b{font:600 17px/1.3 Poppins,sans-serif}.tbp-l span{font-size:15px;line-height:1.35;color:#5F5A7A}
.tbp-f{margin:0 0 14px;padding:14px 18px;border-radius:14px;background:#FFF1D0}
.tbp-pr{display:flex;align-items:baseline;gap:12px;font-family:Poppins,sans-serif}.tbp-pr s{font-size:21px;font-weight:600;color:#6b6480;text-decoration-color:#D8342B;text-decoration-thickness:3px}.tbp-pr b{font-size:42px;line-height:1.1;font-weight:800}
.tbp-f p{margin:2px 0 0;font-size:15px;line-height:1.45;color:#4b4568}.tbp-f time{font-weight:700;color:#B3261E;font-variant-numeric:tabular-nums}
.tbp-go{display:block;text-align:center;text-decoration:none;background:#1C7A4A;color:#fff;font:600 17px/1.3 Poppins,sans-serif;padding:16px;border-radius:12px}.tbp-go:hover{background:#166440}
.tbp-pl{display:block;text-align:center;padding:13px 0 0;min-height:44px;box-sizing:border-box;color:#4E448A;font:600 16px/1.3 Poppins,sans-serif}
.tbp-pill{position:fixed;left:14px;bottom:14px;z-index:15;padding:0;border:0;background:none;color:#fff;text-align:left;cursor:pointer;font-family:Inter,system-ui,sans-serif;animation:tbp-land .6s cubic-bezier(.2,1.3,.4,1) both}
@keyframes tbp-land{from{opacity:0;transform:translateY(90px) scale(.7)}}
.tbp-card{position:relative;display:flex;align-items:center;gap:10px;box-sizing:border-box;padding:10px 12px 10px 16px;border-radius:18px;background:#2D2752;box-shadow:0 10px 28px #1a143d73}.tbp-pill:hover .tbp-card{background:#3A3368}
/* One 8 second round: he rises from behind the card, nods as "Enroll now" pops up, then goes down. */
.tbp-me{position:absolute;left:8px;bottom:100%;width:108px;height:150px;clip-path:inset(-30px -30px 0 -30px);pointer-events:none}.tbp-me span{position:absolute;inset:0;animation:tbp-rise 8s .5s infinite both}.tbp-me img{position:absolute;left:0;top:0;width:108px;height:171px;max-width:none;transform-origin:50% 90%;animation:tbp-nod 8s .5s infinite;transition:translate .35s}
@keyframes tbp-rise{0%{transform:translateY(160px);animation-timing-function:cubic-bezier(.2,1.2,.4,1)}9%,74%{transform:none;animation-timing-function:ease-in}81%,to{transform:translateY(160px)}}
@keyframes tbp-nod{0%,12%,27%,45%,60%,to{transform:none}16%{transform:rotate(4deg) scale(1.03)}21%{transform:rotate(-2deg)}49%{transform:rotate(-4deg) scale(1.03)}54%{transform:rotate(2deg)}}
.tbp-hi{position:absolute;left:126px;bottom:calc(100% + 44px);padding:9px 15px;border-radius:14px 14px 14px 3px;background:#F9C45C;color:#2D2752;font:700 17px/1.2 Poppins,sans-serif;white-space:nowrap;box-shadow:0 6px 16px #1a143d40;pointer-events:none;transform-origin:left bottom;animation:tbp-say 8s .5s infinite both}
@keyframes tbp-say{0%,11%,72%,to{transform:scale(0);opacity:0}15%{transform:scale(1.12);opacity:1}18%,68%{transform:none;opacity:1}}
.tbp-low .tbp-me img{translate:0 165px}.tbp-low .tbp-hi{visibility:hidden}
.tbp-pt{display:block;width:130px}.tbp-pt b{display:block;font:700 16px/1.25 Poppins,sans-serif;color:#F9C45C}.tbp-pt span{display:block;font-size:14px;line-height:1.35;white-space:nowrap}.tbp-pt .tbp-new{animation:tbp-line .35s ease-out}@keyframes tbp-line{from{opacity:0;transform:translateY(8px)}}
.tbp-mini{flex:none;width:46px;border-radius:8px;overflow:hidden;background:#FFFEFA;color:#2D2752;text-align:center;transform-origin:top center;animation:tbp-ring 8s .5s infinite}.tbp-mini i{display:block;height:11px;background:#C2411A}.tbp-mini b{display:block;font:800 24px/1.2 Poppins,sans-serif;padding:3px 0 5px}
@keyframes tbp-ring{0%,16%,to{transform:none}2%{transform:rotate(-13deg)}5%{transform:rotate(11deg)}8%{transform:rotate(-8deg)}11%{transform:rotate(5deg)}14%{transform:rotate(-2deg)}}
.tbp-pill:focus-visible{outline:0}
.tbp-side{position:relative;max-width:420px;margin:28px auto 0;border-radius:20px;overflow:hidden;background:#FFFDF8;color:#2D2752;font-family:Inter,system-ui,sans-serif;box-shadow:0 14px 40px #1a143d80}
.tbp-st{position:relative;height:232px;padding:18px 18px 0;box-sizing:border-box;background:#2D2752;color:#fff;overflow:hidden}.tbp-st h2{font:800 30px/1.1 Poppins,sans-serif;letter-spacing:-.8px;margin:0;color:#F9C45C}.tbp-st p{margin:3px 0 0;max-width:136px;font-size:14px;line-height:1.35;color:#E9E5F6}
.tbp-st .tbc{position:absolute;left:18px;bottom:18px;width:104px}.tbp-st .tbc-h{font-size:12px;padding:11px 4px 5px}.tbp-st .tbc-s{padding:5px 0 8px}.tbp-st .tbc-s b{font-size:44px}.tbp-st .tbc-s span{font-size:13px}.tbp-st .tbc::before{left:22px}.tbp-st .tbc::after{right:22px}
.tbp-st img{position:absolute;right:8px;bottom:-26px;width:118px;height:187px}
.tbp-sb{padding:16px 18px 6px}.tbp-side .tbp-l{gap:9px;margin-bottom:14px}.tbp-side .tbp-l li{grid-template-columns:30px 1fr;gap:0 10px}.tbp-side .tbp-l svg{grid-row:1;width:30px;height:30px;padding:6px;border-radius:8px}.tbp-side .tbp-l b{font-size:15px}.tbp-side .tbp-l span{display:none}
.tbp-side .tbp-f{padding:10px 14px;margin-bottom:12px}.tbp-side .tbp-pr b{font-size:32px}.tbp-side .tbp-pr s{font-size:17px}.tbp-side .tbp-f p{font-size:14px}.tbp-side .tbp-go{padding:14px;font-size:16px}.tbp-side .tbp-sx{display:none}
@media(min-width:1100px){.tbp-pdf .viewer-main{padding-right:324px}.tbp-pdf .tbp-side{position:fixed;right:22px;top:80px;width:280px;margin:0;max-height:calc(100dvh - 96px);overflow:auto;animation:tbp-side .6s .3s cubic-bezier(.2,1.1,.4,1) both}.tbp-pdf .tbp-pill{display:none}.tbp-side .tbp-sx{display:block;position:absolute;top:6px;right:6px;width:40px;height:40px;border:0;border-radius:50%;background:none;color:#fff;font-size:24px;line-height:1;cursor:pointer}.tbp-side .tbp-sx:hover{background:#3A3368}}
@keyframes tbp-side{from{transform:translateX(320px)}}
/* Beside a PDF the teacher comes up three times, then only the card stays. */
.tbp-read .tbp-me span,.tbp-read .tbp-me img,.tbp-read .tbp-hi,.tbp-read .tbp-mini{animation-iteration-count:3}.tbp-end .tbp-pill{visibility:hidden}
.tbp-side :focus-visible{outline:3px solid #ED5B2C;outline-offset:2px}
.tbp :focus-visible,.tbp-pill:focus-visible .tbp-card{outline:3px solid #ED5B2C;outline-offset:2px}
@media(max-width:700px){.tbp-top{grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:4px;padding:16px 8px 0 20px}.tbp-t{grid-column:1/-1;grid-row:1;padding:0 44px 0 0}.tbp .tbp-t h2{font-size:33px;letter-spacing:-1px;margin-bottom:4px}.tbp-t p{font-size:15px}
.tbp .tbc{grid-column:1;grid-row:2;width:116px;margin:16px 0 20px}.tbc-h{padding-top:12px}.tbp .tbc-s b{font-size:54px}.tbp .tbq{grid-column:2;grid-row:2;justify-self:end;zoom:.62}
.tbp-x{top:6px;right:6px;background:#2D2752;color:#fff}.tbp-x:hover{background:#3A3368}
.tbp-b{grid-template-columns:minmax(0,1fr);gap:14px;padding:16px 20px 6px}.tbp-l{gap:10px}.tbp-l li{grid-template-columns:36px 1fr;gap:0 12px}.tbp-l svg{width:36px;height:36px;padding:7px}.tbp-l b{font-size:16px}.tbp-l span{font-size:14px}.tbp-f{padding:10px 16px;margin-bottom:12px}.tbp-pr b{font-size:34px}.tbp-go{padding:14px}}
@media(max-width:700px) and (max-height:760px){.tbp-l{grid-template-columns:1fr 1fr;gap:10px 8px}.tbp-l li{grid-template-columns:28px 1fr;gap:0 8px}.tbp-l svg{width:28px;height:28px;padding:5px}.tbp-l span{display:none}.tbp-l b{font-size:14px;line-height:1.25}.tbp .tbq{zoom:.54}.tbp .tbc{margin:12px 0 18px}.tbp .tbp-t h2{font-size:29px}}
@media(max-width:350px){.tbp-pill{zoom:.86}}
@media(prefers-reduced-motion:reduce){.tbp[open],.tbp-pill,.tbp-pill *,.tbp-side{animation:none!important}}
@media print{.tbp,.tbp-pill,.tbp-side{display:none}}`;
    document.head.append(css);

    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointList = () => {
      const list = el('ul', 'tbp-l');
      for (const [icon, title, line] of C.points) { const li = el('li'); li.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[icon]}</svg>`; li.append(el('b', '', title), el('span', '', line)); list.append(li); }
      return list;
    };
    const feeBox = () => {
      const f = el('div', 'tbp-f'), pr = el('div', 'tbp-pr'), till = el('p');
      const price = () => {
        pr.replaceChildren(); if (C.offerOn()) { const s = el('s', '', C.regularFee); s.setAttribute('aria-label', 'Regular fee ' + C.regularFee); pr.append(s); }
        pr.append(el('b', '', C.fee()));
        till.replaceChildren(); if (C.offerOn() && C.offerTill) { const t = el('time', '', C.clock()); till.append(`Offer till ${C.offerDate()}. Ends in `, t); }
      };
      price(); f.append(pr, el('p', '', C.feeFor), till);
      const tick = setInterval(() => { const t = till.querySelector('time'); if (t && C.offerOn()) t.textContent = C.clock(); else if (t) price(); }, 1000);
      return { f, tick };
    };
    const buttons = () => {
      const go = el('a', 'tbp-go', 'Join on WhatsApp'); go.href = C.chat(C.joinText); go.target = '_blank'; go.rel = 'noopener';
      const pl = el('a', 'tbp-pl', 'See the 50-day plan'); pl.href = C.page + '#plan';
      return [go, pl];
    };
    // Banner for the PDF page: fixed at the side on computers, after the last page on phones.
    const side = () => {
      const n = C.daysLeft(), a = el('aside', 'tbp-side'), top = el('div', 'tbp-st'), b = el('div', 'tbp-sb'), pic = el('img'), x = el('button', 'tbp-sx', '×');
      a.setAttribute('aria-label', 'Revision Batch'); pic.src = '/assets/brand/tarun-gupta.webp'; pic.alt = '';
      x.type = 'button'; x.setAttribute('aria-label', 'Close banner');
      top.append(el('h2', '', 'Revision Batch'), el('p', '', 'Class 10 Maths and Science'), C.calendar(n), pic, x);
      b.append(pointList(), feeBox().f, ...buttons()); a.append(top, b);
      const root = document.documentElement; root.classList.add('tbp-pdf', 'tbp-read');
      x.onclick = () => { root.classList.remove('tbp-pdf'); a.remove(); };
      document.getElementById('main').append(a);
      new IntersectionObserver(e => root.classList.toggle('tbp-end', e[0].isIntersecting && innerWidth < 1100)).observe(a);
    };
    // Small moving card that stays after the pop-up is closed. Pressing it opens the pop-up again.
    let turn;
    const pill = () => {
      if (document.querySelector('.tbp-pill')) return;
      const n = C.daysLeft(); if (n <= 0) return;
      const a = el('button', 'tbp-pill'), me = el('span', 'tbp-me'), body = el('span'), text = el('span', 'tbp-pt'), mini = el('span', 'tbp-mini'), line = el('span');
      a.type = 'button'; a.setAttribute('aria-haspopup', 'dialog'); a.setAttribute('aria-label', `Revision Batch, ${n} ${daysText(n)}. Enroll now`);
      const lines = () => [`${n} ${daysText(n)}`, C.offerOn() && C.offerTill ? `${C.fee()} till ${C.offerDate().slice(0, 6)}` : `${C.fee()} full batch`, 'Live class + PDFs'];
      let i = 0; line.textContent = lines()[0];
      text.append(el('b', '', 'Revision Batch'), line); mini.append(el('i'), el('b', '', String(n))); const pic = el('img'); pic.src = '/assets/brand/tarun-gupta.webp'; pic.alt = ''; body.append(pic);
      const card = el('span', 'tbp-card'); card.append(text, mini); me.append(body);
      a.append(me, el('span', 'tbp-hi', 'Enroll now'), card);
      if (!calm) turn = setInterval(() => { i = (i + 1) % 3; line.textContent = lines()[i]; line.classList.remove('tbp-new'); void line.offsetWidth; line.classList.add('tbp-new'); }, 3500);
      // The teacher ducks behind the card while the page scrolls, so the PDFs stay readable.
      let still; const duck = () => { if (!a.isConnected) return removeEventListener('scroll', duck); a.classList.add('tbp-low'); clearTimeout(still); still = setTimeout(() => a.classList.remove('tbp-low'), 1200); };
      addEventListener('scroll', duck, { passive: true });
      a.onclick = () => { clearTimeout(still); show(); };
      document.body.append(a);
    };
    if (MODE === 'pdf') { side(); if (C.showPopup) pill(); return; }     // never open the big pop-up over a PDF by itself
    // Every time the site is opened or reloaded. Moving between pages in the same visit shows only the button.
    const reload = performance.getEntriesByType?.('navigation')[0]?.type === 'reload';
    try { if (sessionStorage.getItem(KEY) && !reload) return pill(); } catch {}

    function show() {
      // Wait for the opening intro, and never cover a payment, sign-in or book reader window.
      if (document.documentElement.classList.contains('tb-intro-on') || document.querySelector('dialog[open]') || document.hidden) return setTimeout(show, 1000);
      const n = C.daysLeft(); if (n <= 0) return;
      const d = el('dialog', 'tbp'); d.setAttribute('aria-labelledby', 'tbp-h');
      const top = el('div', 'tbp-top'), tt = el('div', 'tbp-t'), h = el('h2', '', 'Revision Batch'); h.id = 'tbp-h';
      tt.append(h, el('p', '', 'Class 10 Maths and Science. 50 days, live with Tarun Gupta.')); top.append(tt, C.calendar(n), C.papers());
      const x = el('button', 'tbp-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
      const b = el('div', 'tbp-b'), list = pointList(), buy = el('div'), { f, tick } = feeBox(), [go, pl] = buttons();
      buy.append(f, go, pl); b.append(list, buy);
      d.append(top, b, x); document.querySelector('.tbp-pill')?.remove(); clearInterval(turn); document.body.append(d);
      // Closing shrinks the pop-up into the small card at the bottom left.
      let going = false;
      const shut = () => {
        if (going) return; going = true;
        if (calm || !d.animate) return d.close();
        const r = d.getBoundingClientRect(), dx = 130 - (r.left + r.width / 2), dy = innerHeight - 50 - (r.top + r.height / 2);
        d.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx}px,${dy}px) scale(.12)`, opacity: .2 }], { duration: 320, easing: 'ease-in', fill: 'forwards' });
        setTimeout(() => d.close(), 320);
      };
      x.onclick = shut;
      d.onclick = e => { if (e.target === d) shut(); };
      d.oncancel = e => { e.preventDefault(); shut(); };
      d.onclose = () => { clearInterval(tick); d.remove(); pill(); document.querySelector('.tbp-pill')?.focus({ preventScroll: true }); };
      try { sessionStorage.setItem(KEY, '1'); } catch {}
      d.showModal(); d.scrollTop = 0; go.focus({ preventScroll: true });
    }
    setTimeout(show, C.popupAfterSeconds * 1000);
  }
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', start) : start();
})();
