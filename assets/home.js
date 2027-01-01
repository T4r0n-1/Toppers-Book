// Home page: newest free PDFs, a small question to try, and parts that come in while scrolling.
// Three questions from tests-data.js, copied here because that file is large; tests/home.test.js checks they still match.
export const SAMPLES = [
  { from: 'Science · Life Processes', q: 'Which organ produces bile juice?', options: ['Small intestine', 'Gall bladder', 'Liver', 'Pancreas'], answer: 'C', explanation: 'Bile is made in the liver. The gall bladder only stores it.' },
  { from: 'Maths · Trigonometry', q: 'What is the value of 5 cosec²θ − 5 cot²θ?', options: ['0', '25', '1', '5'], answer: 'D', explanation: 'cosec²θ − cot²θ = 1, so the value is 5 × 1 = 5.' },
  { from: 'Science · Electricity', q: 'Resistors of 6 Ω and 3 Ω are connected in parallel. What is the equivalent resistance?', options: ['0.5 Ω', '9 Ω', '4.5 Ω', '2 Ω'], answer: 'D', explanation: '1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω.' }
];
const el = (tag, cls, ...kids) => { const n = document.createElement(tag); if (cls) n.className = cls; n.append(...kids); return n; };

function quiz(box) {
  const $ = s => box.querySelector(s), next = $('.button'), say = $('.quiz-foot p'), hint = say.textContent;
  let at = 0;
  const draw = () => {
    const s = SAMPLES[at]; $('.quiz-from').textContent = s.from; $('.quiz-n').textContent = `${at + 1} of ${SAMPLES.length}`; $('h3').textContent = s.q; say.textContent = hint; next.hidden = true;
    const buttons = s.options.map((text, i) => {
      const letter = 'ABCD'[i], b = el('button', '', el('b', '', letter), text); b.type = 'button';
      b.onclick = () => {
        const good = letter === s.answer; buttons.forEach(x => { x.disabled = true; });
        buttons['ABCD'.indexOf(s.answer)].classList.add('right'); if (!good) b.classList.add('wrong');
        say.replaceChildren(el('strong', '', good ? 'Correct! ' : `The answer is ${s.answer}. `), s.explanation);
        next.textContent = at + 1 < SAMPLES.length ? 'Next question' : 'Start again'; next.hidden = false;
      };
      return b;
    });
    $('.quiz-options').replaceChildren(...buttons);
  };
  next.onclick = () => { at = (at + 1) % SAMPLES.length; draw(); $('.quiz-options button').focus({ preventScroll: true }); };
  draw();
}

// Runs once, a little before the part comes on screen.
const near = (node, run) => new IntersectionObserver((list, me) => { if (list.some(e => e.isIntersecting)) { me.disconnect(); run(); } }, { rootMargin: '700px' }).observe(node);

async function pdfs(row) {
  const { downloads, viewHref, orderedValues, DOWNLOAD_SUBJECTS } = await import('./downloads-data.js');
  document.querySelectorAll('[data-pdf-count]').forEach(n => { n.textContent = downloads.length; });
  // Newest first, one from each subject in turn, so every student sees something of theirs.
  const left = downloads.filter(d => d.preview), pick = [];
  while (left.length && pick.length < 12) for (const s of orderedValues(left, 'subject', DOWNLOAD_SUBJECTS)) { const i = left.findIndex(d => d.subject === s); if (pick.length < 12) pick.push(...left.splice(i, 1)); }
  row.replaceChildren(...pick.map(d => {
    const img = el('img'); img.src = d.preview; img.alt = ''; img.loading = 'lazy'; img.width = 560; img.height = 792;
    const a = el('a', '', img, d.title, el('small', '', d.subject)); a.href = viewHref(d); a.target = '_blank'; a.rel = 'noopener noreferrer'; return el('li', '', a);
  }));
  document.getElementById('pdf-subjects').replaceChildren(...orderedValues(downloads, 'subject', DOWNLOAD_SUBJECTS).map(s => {
    const a = el('a', '', s, el('b', '', String(downloads.filter(d => d.subject === s).length))); a.href = '/downloads.html#' + s.toLowerCase().replaceAll(' ', '-'); return a;
  }));
}

function rise() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const watch = new IntersectionObserver(list => list.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); watch.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
  document.querySelectorAll('[data-rise]').forEach(n => {
    if (n.getBoundingClientRect().top < innerHeight) return; // already on screen: never hide it
    n.style.setProperty('--d', (n.dataset.rise || 0) + 's'); n.classList.add('rise'); watch.observe(n);
    n.addEventListener('transitionend', e => { if (e.target === n && e.propertyName === 'transform') n.classList.remove('rise', 'in'); });
  });
}

if (typeof document !== 'undefined') {
  quiz(document.getElementById('quiz'));
  // The book intro (assets/intro.js) shrinks the whole page onto the screen, so wait for it before asking what is in view.
  const start = () => {
    if (document.documentElement.classList.contains('tb-intro-on')) return setTimeout(start, 150);
    const row = document.getElementById('pdf-row'); near(row, () => pdfs(row).catch(() => { row.style.minHeight = 0; }));
    rise();
  };
  start();
}
