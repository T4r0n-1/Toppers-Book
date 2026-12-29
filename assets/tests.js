import { tests, LETTERS, isNew, filterTests, uniqueSubjects, scoreTest, resultMessage } from './tests-data.js';
import { askReview } from './review.js?v=1';
import { showAccount, signedIn } from './test-login.js?v=1';

const $ = s => document.querySelector(s);
const KEY = 'toppers-mcq-tests-v1';
const state = { subject: 'all' };
let test = null, attempt = null, position = 0, timer = null, report = null;

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v; else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c !== null && c !== undefined && c !== false) node.append(c);
  return node;
}

// ---- saved attempts (this browser only) ----
function store() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } }
function saved(id) {
  const a = store()[id], t = tests.find(x => x.id === id);
  if (!a || !t || typeof a !== 'object' || !Number.isFinite(a.started) || a.count !== t.questions.length) return null;
  a.answers = a.answers && typeof a.answers === 'object' ? a.answers : {};
  return a;
}
function save() {
  if (!test || !attempt) return;
  attempt.position = position;
  try { const all = store(); all[test.id] = attempt; localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* storage unavailable: keep going in memory */ }
}

// ---- views ----
function view(name) { for (const v of ['list', 'start', 'test', 'results']) $('#view-' + v).hidden = v !== name; window.scrollTo(0, 0); }
function minutesLabel(t) { return t.minutes ? `${t.minutes} min` : 'No limit'; }

function testCard(t) {
  const last = saved(t.id);
  const status = last ? (last.submitted ? `Last score: ${scoreTest(t, last.answers).correct}/${t.questions.length}` : 'In progress') : null;
  return el('a', { class: 'test-card', href: '#' + t.id, 'data-subject': t.subject },
    el('span', { class: 'test-card-icon', 'aria-hidden': 'true' }, t.subject === 'Maths' ? '📐' : t.subject === 'Science' ? '🧪' : '📝'),
    el('div', { class: 'test-card-body' },
      el('div', { class: 'download-tags' }, el('span', {}, t.classLevel), el('span', {}, t.subject), isNew(t) && el('span', { class: 'tag-new' }, 'NEW')),
      el('h3', {}, t.title),
      t.description && el('p', {}, t.description),
      el('div', { class: 'test-card-foot' },
        el('small', {}, `${t.questions.length} questions · ${minutesLabel(t)} · ${t.chapter}`),
        status && el('small', { class: 'test-card-status' + (last.submitted ? ' done' : '') }, status),
        el('span', { class: 'button button-small' }, last && !last.submitted ? 'Resume →' : 'Start test →'))));
}

function renderList() {
  const shown = filterTests(tests, state);
  $('#test-list').replaceChildren(...shown.map(testCard));
}

function renderChips() {
  const subjects = uniqueSubjects(tests);
  const box = $('#subject-chips');
  box.hidden = subjects.length < 2;
  box.replaceChildren(...['all', ...subjects].map(v => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(state.subject === v), 'data-value': v }, v === 'all' ? 'All subjects' : v)));
}

function showList() {
  clearInterval(timer); test = null;
  if (!tests.length) { $('#tests-soon').hidden = false; $('.tests-hero .downloads-stats').hidden = true; }
  renderChips(); renderList(); view('list');
}

function showStart() {
  clearInterval(timer);
  $('#start-tags').replaceChildren(el('span', {}, test.classLevel), el('span', {}, test.subject), el('span', { class: 'tag-cat' }, test.chapter));
  $('#start-title').textContent = test.title;
  $('#start-description').textContent = test.description || '';
  $('#start-count').textContent = test.questions.length;
  $('#start-time').textContent = minutesLabel(test);
  $('#start-marks').textContent = test.questions.length;
  $('#rule-timer').textContent = test.minutes ? `You get ${test.minutes} minutes. The test submits itself when time runs out.` : 'There is no time limit for this test.';
  const last = saved(test.id);
  $('#resume-test').hidden = !last || last.submitted;
  $('#last-result').hidden = !last || !last.submitted;
  $('#start-test').textContent = last ? 'Start again →' : 'Start test →';
  view('start'); $('#start-title').focus();
}

function begin() {
  const now = Date.now();
  attempt = { started: now, deadline: test.minutes ? now + test.minutes * 60000 : null, answers: {}, submitted: false, count: test.questions.length };
  position = 0; save(); showQuestion(true); startClock();
}

function resume() { attempt = saved(test.id); if (!attempt) return showStart(); position = Number.isInteger(attempt.position) ? attempt.position : 0; if (attempt.submitted) return showResults(); showQuestion(true); startClock(); }

// ---- taking the test ----
function tick() {
  if (!attempt || attempt.submitted) return;
  if (attempt.deadline === null) { $('#test-timer').textContent = 'No time limit'; return; }
  const s = Math.max(0, Math.ceil((attempt.deadline - Date.now()) / 1000));
  $('#test-timer').textContent = `⏱ ${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
  $('#test-timer').classList.toggle('urgent', s <= 60);
  if (!s) finish('Time up');
}
function startClock() { clearInterval(timer); tick(); if (attempt && !attempt.submitted) timer = setInterval(tick, 1000); }

function answered(i) { const a = attempt.answers[i]; return Number.isInteger(a) && a >= 0 && a < 4; }

function showQuestion(focus = false) {
  if (attempt.deadline !== null && attempt.deadline <= Date.now()) return finish('Time up');
  if ($('#view-test').hidden) view('test');
  const list = test.questions; position = Math.max(0, Math.min(position, list.length - 1));
  const q = list[position];
  $('#test-subject').textContent = `${test.subject.toUpperCase()} · ${test.chapter.toUpperCase()}`;
  $('#test-title').textContent = test.title;
  $('#question-counter').textContent = `Question ${position + 1} of ${list.length}`;
  $('#question-prompt').textContent = q.q;
  $('#question-options').replaceChildren(...q.options.map((text, i) => {
    const radio = el('input', { type: 'radio', name: 'answer', value: i });
    radio.checked = attempt.answers[position] === i;
    radio.addEventListener('change', () => { attempt.answers[position] = i; save(); renderPalette(); });
    return el('label', { class: 'question-option' }, radio, el('span', { class: 'option-letter' }, LETTERS[i]), el('span', {}, text));
  }));
  $('#question-prev').disabled = position === 0;
  $('#question-next').textContent = position === list.length - 1 ? 'Finish & submit →' : 'Next →';
  renderPalette(); save();
  if (focus) $('#question-prompt').focus({ preventScroll: true });
}

function renderPalette() {
  const n = test.questions.length, done = test.questions.filter((_, i) => answered(i)).length;
  $('#answered-count').textContent = `${done} answered · ${n - done} left`;
  $('#test-progress-bar').style.width = `${done * 100 / n}%`;
  $('#question-palette').replaceChildren(...test.questions.map((_, i) => {
    const b = el('button', { type: 'button', class: answered(i) ? 'answered' : '', 'aria-current': String(i === position), 'aria-label': `Question ${i + 1}, ${answered(i) ? 'answered' : 'not answered'}` }, String(i + 1));
    b.addEventListener('click', () => { position = i; showQuestion(true); });
    return b;
  }));
}

function askSubmit() {
  tick(); if (attempt.submitted) return;
  const left = test.questions.filter((_, i) => !answered(i)).length;
  $('#submit-summary').textContent = left ? `You have ${left} unanswered question${left === 1 ? '' : 's'}. They will get 0 marks.` : 'You have answered every question. Well done!';
  if (!$('#submit-dialog').open) $('#submit-dialog').showModal();
}

function finish(reason = 'Submitted') {
  if (!attempt || attempt.submitted) return;
  attempt.submitted = true; attempt.reason = reason;
  attempt.finished = attempt.deadline === null ? Date.now() : Math.min(Date.now(), attempt.deadline);
  clearInterval(timer); save();
  if ($('#submit-dialog').open) $('#submit-dialog').close();
  showResults();
}

// ---- result ----
function showResults() {
  clearInterval(timer); report = scoreTest(test, attempt.answers);
  $('#results-title').textContent = test.title;
  const mins = Math.max(0, Math.round(((attempt.finished || Date.now()) - attempt.started) / 60000));
  $('#result-context').textContent = `${attempt.reason || 'Submitted'} · ${mins} minute${mins === 1 ? '' : 's'} taken · 1 mark per correct answer, no negative marking.`;
  $('#result-score').textContent = `${report.correct} / ${report.total} marks`;
  $('#result-percent').textContent = `${report.percent}%`;
  $('#result-message').textContent = resultMessage(report.percent);
  $('#result-correct').textContent = report.correct; $('#result-wrong').textContent = report.wrong; $('#result-skipped').textContent = report.skipped;
  $('.score-hero').classList.toggle('great', report.percent >= 75);
  $('#review-filter').value = 'all'; renderReview();
  askReview($('#review-ask'), { testId: test.id, score: report.correct, total: report.total });
  view('results'); $('#results-title').focus();
}

function renderReview() {
  const filter = $('#review-filter').value;
  const items = report.review.filter(r => filter === 'all' || r.status === filter);
  const label = { correct: '✓ Correct', wrong: '✗ Wrong', skipped: '– Skipped' };
  $('#answer-review').replaceChildren(...items.map(r => el('article', { class: 'review-card' },
    el('span', { class: `review-tag ${r.status === 'skipped' ? 'unanswered' : r.status}` }, label[r.status]),
    el('h3', {}, `${r.number}. ${r.q}`),
    el('ol', { class: 'review-options' }, ...r.options.map((o, i) => el('li', { class: [i === r.correctIndex && 'is-correct', i === r.selected && i !== r.correctIndex && 'is-wrong'].filter(Boolean).join(' ') },
      el('b', {}, LETTERS[i]), el('span', {}, o),
      i === r.correctIndex && el('em', {}, 'Correct answer'),
      i === r.selected && el('em', {}, 'Your answer')))),
    r.explanation && el('p', { class: 'review-explanation' }, r.explanation))));
  if (!items.length) $('#answer-review').append(el('p', {}, 'No questions here.'));
}

// ---- routing: /tests.html#<test-id> ----
function route() {
  const id = decodeURIComponent(location.hash.slice(1));
  test = tests.find(t => t.id === id) || null;
  if (!test) return showList();
  const last = saved(test.id);
  if (last && !last.submitted && (last.deadline === null || last.deadline > Date.now())) { attempt = last; return showStart(); }
  if (last && !last.submitted) { attempt = last; position = 0; return finish('Time up'); }
  attempt = last; showStart();
}

$('#subject-chips').addEventListener('click', e => { const b = e.target.closest('button[data-value]'); if (!b) return; state.subject = b.dataset.value; renderChips(); renderList(); });
// A test starts only after sign-in. The student may have opened another test while the window was up.
const gated = go => async event => { const chosen = test; if (await signedIn(event.currentTarget) && test === chosen && test) go(); };
$('#start-test').addEventListener('click', gated(begin));
$('#resume-test').addEventListener('click', gated(resume));
$('#last-result').addEventListener('click', resume);
$('#question-form').addEventListener('submit', e => e.preventDefault());
$('#question-prev').addEventListener('click', () => { position--; showQuestion(true); });
$('#question-next').addEventListener('click', () => { if (position === test.questions.length - 1) askSubmit(); else { position++; showQuestion(true); } });
$('#clear-answer').addEventListener('click', () => { delete attempt.answers[position]; showQuestion(); });
$('#submit-test').addEventListener('click', askSubmit);
$('#leave-test').addEventListener('click', () => { save(); showStart(); });
$('#keep-going').addEventListener('click', () => $('#submit-dialog').close());
$('#confirm-submit').addEventListener('click', () => finish());
$('#retake-test').addEventListener('click', gated(begin));
$('#review-filter').addEventListener('change', renderReview);
document.addEventListener('visibilitychange', () => { if (!document.hidden) tick(); });
window.addEventListener('hashchange', route);
const year = $('#year'); if (year) year.textContent = new Date().getFullYear();

$('#stat-tests').textContent = tests.length;
$('#stat-questions').textContent = tests.reduce((n, t) => n + t.questions.length, 0);
route();
showAccount($('#account-line'));
