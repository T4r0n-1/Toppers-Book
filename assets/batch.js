(() => {
  const C = window.TBBatch, $ = id => document.getElementById(id), n = C.daysLeft();
  $('year').textContent = new Date().getFullYear();
  $('menu-button').onclick = () => $('menu-button').setAttribute('aria-expanded', String($('nav-links').classList.toggle('open')));
  if (n > 0) { const css = document.createElement('style'); css.textContent = C.calendarCss; document.head.append(css); $('count').append(C.calendar(n)); }
  else { $('count').hidden = true; $('hero-note').textContent = 'Boards have started. Message us for doubt support and the next batch.'; }
  const long = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  $('exam-date').textContent = long(C.examDate); $('start-date').textContent = long(C.batchStart);
  const node = (tag, text) => { const e = document.createElement(tag); e.textContent = text; return e; };
  const price = () => {
    const on = C.offerOn(), was = () => on ? [node('s', C.regularFee)] : [];
    $('price').replaceChildren(...was(), node('b', C.fee()), node('span', C.feeFor));
    $('fee').replaceChildren(...was(), `${C.fee()} ${C.feeFor}`);
    $('till').hidden = !on || !C.offerTill; if (on && C.offerTill) $('till').replaceChildren(`Offer till ${C.offerDate()}. Ends in `, node('time', C.clock()));
  };
  price();
  const tick = setInterval(() => { if (!C.offerTill) clearInterval(tick); else if (C.offerOn()) $('till').querySelector('time').textContent = C.clock(); else { clearInterval(tick); price(); } }, 1000);
  if (n <= 0) { $('price').hidden = $('till').hidden = true; clearInterval(tick); }
  // Mark the running week of the plan.
  const day = Math.round((Date.parse(C.today()) - Date.parse(C.batchStart)) / 864e5) + 1, weeks = [...document.querySelectorAll('.weeks li')];
  if (day > 0) { const now = weeks.findIndex(li => day <= +li.dataset.end); weeks.forEach((li, i) => { li.classList.toggle('done', now < 0 || i < now); li.classList.toggle('now', i === now); }); }
  const chat = C.chat;
  $('one').href = chat('Namaste, I want to know about one-to-one online classes for Class 10.');
  $('demo-form').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    const url = chat(`Namaste, I want to book the ₹99 demo class for the 50-day revision batch.\nName: ${f.get('name').trim()}\nClass: 10 (CBSE)\nSubjects: ${f.get('subject')}\nI am the: ${f.get('who')}`);
    window.open(url, '_blank', 'noopener');
    $('again').href = url; $('sent').hidden = false;
  };
})();
