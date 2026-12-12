// MCQ tests shown on /tests.html.
//
// HOW TO ADD A TEST
// Copy one test object below, give it a NEW id, change the details and the
// questions, and put it at the top of the list (newest first). Never reuse an id:
// a student's saved attempt is stored under it.
//
// Test fields:
//   id          unique, lowercase-with-dashes, e.g. 'maths-real-numbers-1'
//   title       shown on the card, e.g. 'Real Numbers · Test 1'
//   subject     one of TEST_SUBJECTS
//   classLevel  e.g. 'Class 10'
//   chapter     chapter name, e.g. 'Real Numbers' (or 'Full syllabus')
//   minutes     time limit; 0 means no timer
//   added       'YYYY-MM-DD'; tests added in the last 30 days get a NEW badge
//   description optional, one short sentence
//   questions   list of questions (1 mark each, no negative marking)
//
// Question fields:
//   q           the question
//   options     exactly 4 choices, in the order A, B, C, D
//   answer      the correct letter: 'A', 'B', 'C' or 'D'
//   explanation optional, shown after the test with the correct answer

export const TEST_SUBJECTS = ['Maths', 'Science', 'Social Science', 'English', 'Hindi', 'Other'];
export const LETTERS = ['A', 'B', 'C', 'D'];

export const tests = [
  {
    id: 'science-chemical-reactions-1',
    title: 'Chemical Reactions and Equations · Test 1',
    subject: 'Science',
    classLevel: 'Class 10',
    chapter: 'Chemical Reactions and Equations',
    minutes: 6,
    added: '2026-12-11',
    description: 'Types of reactions, balancing and everyday examples. A quick sample test.',
    questions: [
      { q: 'Rusting of iron is an example of which process?', options: ['Reduction', 'Oxidation', 'Decomposition', 'Neutralisation'], answer: 'B', explanation: 'Iron combines with oxygen (in the presence of moisture) to form iron oxide, so iron is oxidised.' },
      { q: 'CaO + H₂O → Ca(OH)₂ is which type of reaction?', options: ['Combination', 'Decomposition', 'Displacement', 'Double displacement'], answer: 'A', explanation: 'Two reactants combine to form a single product, so it is a combination reaction.' },
      { q: 'Fe + CuSO₄ → FeSO₄ + Cu is an example of:', options: ['Combination reaction', 'Decomposition reaction', 'Displacement reaction', 'Double displacement reaction'], answer: 'C', explanation: 'Iron is more reactive than copper, so it displaces copper from copper sulphate solution.' },
      { q: 'Which gas is released when zinc reacts with dilute sulphuric acid?', options: ['Oxygen', 'Carbon dioxide', 'Sulphur dioxide', 'Hydrogen'], answer: 'D', explanation: 'Zn + H₂SO₄ → ZnSO₄ + H₂. The gas given off is hydrogen.' },
      { q: 'Which of these chemical equations is balanced?', options: ['H₂ + O₂ → H₂O', '2H₂ + O₂ → 2H₂O', 'H₂ + 2O₂ → 2H₂O', '2H₂ + 2O₂ → H₂O'], answer: 'B', explanation: 'In 2H₂ + O₂ → 2H₂O there are 4 hydrogen atoms and 2 oxygen atoms on each side.' },
      { q: 'Silver chloride turns grey in sunlight. This is a:', options: ['Combination reaction', 'Decomposition reaction caused by light', 'Displacement reaction', 'Neutralisation reaction'], answer: 'B', explanation: '2AgCl → 2Ag + Cl₂ in sunlight. One substance breaks into simpler ones using light energy.' },
    ],
  },
  {
    id: 'maths-real-numbers-1',
    title: 'Real Numbers · Test 1',
    subject: 'Maths',
    classLevel: 'Class 10',
    chapter: 'Real Numbers',
    minutes: 5,
    added: '2026-12-11',
    description: 'HCF, LCM, prime factorisation and irrational numbers. A quick sample test.',
    questions: [
      { q: 'What is the HCF of 26 and 91?', options: ['7', '13', '26', '91'], answer: 'B', explanation: '26 = 2 × 13 and 91 = 7 × 13. The only common prime factor is 13.' },
      { q: 'What is the LCM of 6, 72 and 120?', options: ['120', '240', '360', '720'], answer: 'C', explanation: '6 = 2 × 3, 72 = 2³ × 3², 120 = 2³ × 3 × 5. LCM = 2³ × 3² × 5 = 360.' },
      { q: 'The HCF of two numbers is 9 and their product is 1620. What is their LCM?', options: ['90', '162', '180', '1620'], answer: 'C', explanation: 'HCF × LCM = product of the numbers, so LCM = 1620 ÷ 9 = 180.' },
      { q: 'Which of these numbers is irrational?', options: ['√9', '0.25', '22/7', '√5'], answer: 'D', explanation: '√9 = 3, 0.25 = 1/4 and 22/7 are rational. 5 is not a perfect square, so √5 is irrational.' },
      { q: 'What is the prime factorisation of 156?', options: ['2 × 3 × 13', '2² × 3 × 13', '2² × 3² × 13', '2³ × 13'], answer: 'B', explanation: '156 = 2 × 78 = 2 × 2 × 39 = 2² × 3 × 13.' },
    ],
  },
];

// ---- helpers (used by the page and the tests) ----

export function answerIndex(question) { return LETTERS.indexOf(question.answer); }

export function isNew(test, now = Date.now()) {
  const t = Date.parse(test.added || '');
  return Number.isFinite(t) && now - t >= 0 && now - t < 30 * 86400000;
}

export function validateTest(test) {
  const problems = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(test.id || '')) problems.push('id must be lowercase-with-dashes');
  for (const key of ['title', 'classLevel', 'chapter']) if (!String(test[key] || '').trim()) problems.push(`${key} is missing`);
  if (!TEST_SUBJECTS.includes(test.subject)) problems.push(`subject must be one of ${TEST_SUBJECTS.join(', ')}`);
  if (!Number.isFinite(test.minutes) || test.minutes < 0 || test.minutes > 300) problems.push('minutes must be 0–300');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(test.added || '')) problems.push("added must be 'YYYY-MM-DD'");
  if (!Array.isArray(test.questions) || !test.questions.length) problems.push('questions are missing');
  else test.questions.forEach((q, i) => {
    const n = `question ${i + 1}`;
    if (!String(q.q || '').trim()) problems.push(`${n}: q is missing`);
    if (!Array.isArray(q.options) || q.options.length !== 4 || q.options.some(o => !String(o).trim())) problems.push(`${n}: needs exactly 4 options`);
    else if (new Set(q.options.map(o => String(o).trim())).size !== 4) problems.push(`${n}: options repeat`);
    if (!LETTERS.includes(q.answer)) problems.push(`${n}: answer must be 'A', 'B', 'C' or 'D'`);
  });
  return problems;
}

export function filterTests(items, { subject = 'all' } = {}) {
  return items.filter(t => subject === 'all' || t.subject === subject);
}

export function uniqueSubjects(items) {
  return TEST_SUBJECTS.filter(s => items.some(t => t.subject === s));
}

// answers: { [questionIndex]: optionIndex }
export function scoreTest(test, answers = {}) {
  let correct = 0, wrong = 0, skipped = 0;
  const review = test.questions.map((q, i) => {
    const raw = answers[i];
    const selected = Number.isInteger(raw) && raw >= 0 && raw < q.options.length ? raw : null;
    const right = answerIndex(q);
    const status = selected === null ? 'skipped' : selected === right ? 'correct' : 'wrong';
    if (status === 'correct') correct++; else if (status === 'wrong') wrong++; else skipped++;
    return { number: i + 1, q: q.q, options: q.options, explanation: q.explanation || '', selected, correctIndex: right, status };
  });
  const total = test.questions.length;
  return { total, correct, wrong, skipped, attempted: correct + wrong, percent: total ? Math.round(correct * 100 / total) : 0, review };
}

export function resultMessage(percent) {
  if (percent >= 90) return 'Outstanding! Topper level. 🏆';
  if (percent >= 75) return 'Great work! Just a few to fix.';
  if (percent >= 50) return 'Good try. Revise the wrong ones and retake.';
  return 'Keep going. Read the explanations, revise the chapter, then try again.';
}
