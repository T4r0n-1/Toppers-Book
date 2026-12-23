// Free PDF downloads shown on /downloads.html.
//
// HOW TO ADD A PDF
// 1. Small PDF (under ~20 MB): put it in the /downloads/ folder of this repo,
//    e.g. downloads/class10-maths-formula-sheet.pdf, and set `file` to
//    '/downloads/class10-maths-formula-sheet.pdf'.
//    Large PDF: upload it to Google Drive (Anyone with the link can view) or
//    another host and set `url` to that https link instead of `file`.
//    Cloudflare Pages refuses any single file over 25 MiB.
// 2. Add one object below. Newest first. Never reuse an `id`.
//
// Fields:
//   id          unique, lowercase-with-dashes
//   title       shown on the card
//   classLevel  e.g. 'Class 10' (used by the class filter)
//   subject     e.g. 'Maths', 'Science' (used by the subject filter)
//   category    one of DOWNLOAD_CATEGORIES
//   description one or two short sentences
//   file | url  same-site '/downloads/....pdf' path OR an https:// link
//   pages       optional number
//   sizeMB      optional number, e.g. 2.4
//   added       'YYYY-MM-DD'; items added in the last 30 days get a NEW badge
//   preview     optional first-page picture, '/assets/download-previews/<name>.webp'
//               (make it with: pdftoppm -f 1 -l 1 -scale-to-x 560 -scale-to-y -1 -png file.pdf out)

export const DOWNLOAD_CATEGORIES = ['Notes', 'Formula sheet', 'PYQs', 'Sample paper', 'Worksheet', 'Mind map', 'Exam strategy', 'Other'];

export const downloads = [
  {
    id: 'class10-irrational-proofs',
    title: 'Irrational Proofs',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: '√2, √3, √5 ke poore proof aur \'given that\' wale board questions: 10 solved, exam mein likhne layak.',
    file: '/downloads/toppers-code-class10-irrational-proofs.pdf',
    preview: '/assets/download-previews/toppers-code-class10-irrational-proofs.webp',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-23',
  },
  {
    id: 'class10-how-to-think-command-words',
    title: 'How to Think Command Words',
    classLevel: 'Class 10',
    subject: 'All',
    category: 'Exam strategy',
    description: 'State, Explain, Why, Justify: har command word ka answer kaise likhna hai. Cheat sheet, 16 solved questions (Science + SST), time rule aur practice test.',
    file: '/downloads/toppers-code-class10-how-to-think-command-words.pdf',
    preview: '/assets/download-previews/toppers-code-class10-how-to-think-command-words.webp',
    pages: 10,
    sizeMB: 0.2,
    added: '2026-12-22',
  },
  {
    id: 'class10-acid-reactions',
    title: 'Acid Reactions',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Acid Chapter All Important Reactions',
    file: '/downloads/toppers-code-class10-acid-reactions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-acid-reactions.png',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-22',
  },
  {
    id: 'class10-industrial-pollution-geography',
    title: 'Industrial Pollution Geography',
    classLevel: 'Class 10',
    subject: 'SST',
    category: 'Notes',
    description: 'Industrial Pollution Geography',
    file: '/downloads/toppers-code-class10-industrial-pollution-geography.pdf',
    preview: '/assets/download-previews/toppers-code-class10-industrial-pollution-geography.png',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-22',
  },
  {
    id: 'class10-civil-disobedience-important-questions',
    title: 'Civil Disobedience Important Questions',
    classLevel: 'Class 10',
    subject: 'Sst',
    category: 'Notes',
    description: 'Civil Disobedience Important Questions',
    file: '/downloads/toppers-code-class10-civil-disobedience-important-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-civil-disobedience-important-questions.png',
    pages: 8,
    sizeMB: 0.2,
    added: '2026-12-21',
  },
  {
    id: 'class10-money-and-credit-all-important-questions',
    title: 'Money and Credit All Important Questions',
    classLevel: 'Class 10',
    subject: 'SST',
    category: 'Notes',
    description: 'Money and Credit All Important Questions',
    file: '/downloads/toppers-code-class10-money-and-credit-all-important-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-money-and-credit-all-important-questions.png',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-21',
  },
  {
    id: 'class10-sports-day-flag-important-question-maths',
    title: 'Sports Day Flag Important Question Maths',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Sports Day Flag Important Question Maths',
    file: '/downloads/toppers-code-class10-sports-day-flag-important-question-maths.pdf',
    preview: '/assets/download-previews/toppers-code-class10-sports-day-flag-important-question-maths.png',
    pages: 8,
    sizeMB: 0.4,
    added: '2026-12-20',
  },
  {
    id: 'class10-political-parties-notes',
    title: 'Political Parties Notes',
    classLevel: 'Class 10',
    subject: 'SST',
    category: 'Notes',
    description: 'Political Parties Notes',
    file: '/downloads/toppers-code-class10-political-parties-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-political-parties-notes.png',
    pages: 9,
    sizeMB: 0.2,
    added: '2026-12-20',
  },
  {
    id: 'class10-mirror-sign-convection',
    title: 'Mirror Sign Convection',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Mirror Sign Convection',
    file: '/downloads/toppers-code-class10-mirror-sign-convection.pdf',
    preview: '/assets/download-previews/toppers-code-class10-mirror-sign-convection.png',
    pages: 12,
    sizeMB: 0.5,
    added: '2026-12-20',
  },
  {
    id: 'class10-sample-paper-plan',
    title: 'Sample Paper Plan',
    classLevel: 'Class 10',
    subject: 'All',
    category: 'Notes',
    description: 'Sample Paper Plan',
    file: '/downloads/toppers-code-class10-sample-paper-plan.pdf',
    preview: '/assets/download-previews/toppers-code-class10-sample-paper-plan.png',
    pages: 10,
    sizeMB: 0.5,
    added: '2026-12-19',
  },
  {
    id: 'class10-uv-table-lens-mirror',
    title: 'UV Table Lens Mirror',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'CBQ UV Table Lens Mirror',
    file: '/downloads/toppers-code-class10-uv-table-lens-mirror.pdf',
    preview: '/assets/download-previews/toppers-code-class10-uv-table-lens-mirror.png',
    pages: 11,
    sizeMB: 0.4,
    added: '2026-12-19',
  },
  {
    id: 'class10-leafy-ball-fountain-full-solution',
    title: 'Leafy Ball Fountain Full Solution',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Leafy Ball Fountain Full Solution',
    file: '/downloads/toppers-code-class10-leafy-ball-fountain-full-solution.pdf',
    preview: '/assets/download-previews/toppers-code-class10-leafy-ball-fountain-full-solution.png',
    pages: 8,
    sizeMB: 0.6,
    added: '2026-12-18',
  },
  {
    id: 'class10-circle-full-chapter',
    title: 'Circle Full Chapter',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Circle Full Chapter',
    file: '/downloads/toppers-code-class10-circle-full-chapter.pdf',
    preview: '/assets/download-previews/toppers-code-class10-circle-full-chapter.png',
    pages: 14,
    sizeMB: 0.2,
    added: '2026-12-17',
  },
  {
    id: 'class10-trigonometry-notes',
    title: 'Trigonometry Notes',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Trigonometry Notes for Class 10',
    file: '/downloads/toppers-code-class10-trigonometry-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-trigonometry-notes.png',
    pages: 21,
    sizeMB: 1,
    added: '2026-12-17',
  },
  {
    id: 'class10-science-revision-notes',
    title: 'Science Revision Notes',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Revision Notes of Science All Chapters',
    file: '/downloads/toppers-code-class10-science-revision-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-science-revision-notes.png',
    pages: 69,
    sizeMB: 0.3,
    added: '2026-12-17',
  },
  {
    id: 'class10-human-eye-colourful-world',
    title: 'Human Eye & Colourful World',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'All important Question of CH - Human Eye & Colourful World',
    file: '/downloads/toppers-code-class10-human-eye-colourful-world.pdf',
    preview: '/assets/download-previews/toppers-code-class10-human-eye-colourful-world.png',
    pages: 28,
    sizeMB: 0.3,
    added: '2026-12-17',
  },
  {
    id: 'class10-potato-race-full-solution',
    title: 'Potato Race Full Solution',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Ex - Potato Race Full Solution',
    file: '/downloads/toppers-code-class10-potato-race-full-solution.pdf',
    preview: '/assets/download-previews/toppers-code-class10-potato-race-full-solution.png',
    pages: 9,
    sizeMB: 0.5,
    added: '2026-12-16',
  },
  {
    id: 'class10-chemistry-all-important-diagrams',
    title: 'Chemistry All Important Diagrams',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Chemistry All Important Diagrams',
    file: '/downloads/toppers-code-class10-chemistry-all-important-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-chemistry-all-important-diagrams.png',
    pages: 19,
    sizeMB: 0.2,
    added: '2026-12-16',
  },
  {
    id: 'class10-biology-all-important-diagrams',
    title: 'Biology All Important Diagrams',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Biology All Important Diagrams',
    file: '/downloads/toppers-code-class10-biology-all-important-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-biology-all-important-diagrams.png',
    pages: 21,
    sizeMB: 0.2,
    added: '2026-12-15',
  },
  {
    id: 'class10-physics-all-important-diagrams',
    title: 'Physics All Important Diagrams',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Physics All Important Diagrams',
    file: '/downloads/toppers-code-class10-physics-all-important-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-physics-all-important-diagrams.png',
    pages: 23,
    sizeMB: 0.7,
    added: '2026-12-15',
  },
  {
    id: 'class10-cbq-ch-1-chemistry',
    title: 'CBQ Ch -1 Chemistry',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Other',
    description: 'All PYQ CBQ Questions of Ch -1 (Chemistry)',
    file: '/downloads/toppers-code-class10-cbq-ch-1-chemistry.pdf',
    preview: '/assets/download-previews/toppers-code-class10-cbq-ch-1-chemistry.png',
    pages: 18,
    sizeMB: 0.2,
    added: '2026-12-14',
  },
  {
    id: 'class10-cheat-sheet-of-lens-ray-diagrams',
    title: 'Cheat Sheet of Lens Ray Diagrams',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Cheat Sheet of Lens Ray Diagrams',
    file: '/downloads/toppers-code-class10-cheat-sheet-of-lens-ray-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-cheat-sheet-of-lens-ray-diagrams.png',
    pages: 13,
    sizeMB: 0.7,
    added: '2026-12-14',
  },
  {
    id: 'class10-mirror-notes',
    title: 'Mirror Notes',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'This pdf will clear all your concept and doubts for Concave & Convex Mirror.',
    file: '/downloads/toppers-code-class10-mirror-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-mirror-notes.png',
    pages: 12,
    sizeMB: 0.8,
    added: '2026-12-13',
  },
  {
    id: 'class10-all-four-salts-case-based-questions',
    title: 'All four Salts Case Based Questions',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Other',
    description: 'Case Based Questions',
    file: '/downloads/toppers-code-class10-all-four-salts-case-based-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-all-four-salts-case-based-questions.png',
    pages: 9,
    sizeMB: 0.2,
    added: '2026-12-13',
  },
  {
    id: 'class10-all-triangles-theorems',
    title: 'All Triangles Theorems',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'All Triangles Theorems',
    file: '/downloads/toppers-code-class10-all-triangles-theorems.pdf',
    preview: '/assets/download-previews/toppers-code-class10-all-triangles-theorems.png',
    pages: 11,
    sizeMB: 0.2,
    added: '2026-12-12',
  },
  {
    id: 'class10-sst-repeated-questions',
    title: 'SST Repeated Questions',
    classLevel: 'Class 10',
    subject: 'Social Study',
    category: 'Notes',
    description: 'SST Repeated Questions',
    file: '/downloads/toppers-code-class10-sst-repeated-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-sst-repeated-questions.png',
    pages: 24,
    sizeMB: 0.2,
    added: '2026-12-12',
  },
  {
    id: 'class10-boat-stream-question-notes',
    title: 'Boat & Stream Question Notes',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Boat & Stream Question Notes',
    file: '/downloads/toppers-code-class10-boat-stream-question-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-boat-stream-question-notes.png',
    pages: 6,
    sizeMB: 0.2,
    added: '2026-12-12',
  },
  {
    id: 'class10-science-repeat-questions',
    title: 'Science Repeat Questions ka Code',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'PYQs',
    description: 'From 30 CBSE 2025 and 2026 board papers: a repeat meter showing how often each question type came in all 13 chapters, plus 35 real board questions with answers.',
    file: '/downloads/toppers-code-class10-science-repeat-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-science-repeat-questions.webp',
    pages: 27,
    sizeMB: 0.2,
    added: '2026-12-11',
  },
  {
    id: 'class10-maths-repeat-questions',
    title: 'Maths Repeat Questions ka Code',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'PYQs',
    description: 'From 28 CBSE 2025 and 2026 board papers: a repeat meter showing how often each question type came in every chapter, plus 32 real board questions with step-by-step solutions.',
    file: '/downloads/toppers-code-class10-maths-repeat-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-maths-repeat-questions.webp',
    pages: 23,
    sizeMB: 0.2,
    added: '2026-12-11',
  },
  {
    id: 'class10-geography-maps',
    title: 'Geography Maps ka Code',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'Notes',
    description: 'All 7 Class 10 Geography chapters: short notes, flow charts, a memory trick and India-map position for all 79 map items, plus 49 real board questions (2023–2026).',
    file: '/downloads/toppers-code-class10-geography-maps.pdf',
    preview: '/assets/download-previews/toppers-code-class10-geography-maps.webp',
    pages: 47,
    sizeMB: 1,
    added: '2026-12-10',
  },
  {
    id: 'class10-history-dates',
    title: 'History Dates ka Code',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'Notes',
    description: 'Every Class 10 History date, chapter-wise, with an easy daily-life story to remember each one. 5 chapters, 119 dates.',
    file: '/downloads/toppers-code-class10-history-dates.pdf',
    preview: '/assets/download-previews/toppers-code-class10-history-dates.webp',
    pages: 17,
    sizeMB: 0.2,
    added: '2026-12-09',
  },
  {
    id: 'class10-maths-blueprint-2027',
    title: 'Class 10 Maths Blueprint 2027',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Chapter-wise marks, the most-asked questions and every key formula for the 2027 Maths board exam.',
    file: '/downloads/toppers-code-class10-maths-revision-notes-2027.pdf',
    preview: '/assets/download-previews/toppers-code-class10-maths-revision-notes-2027.webp',
    pages: 14,
    sizeMB: 4.3,
    added: '2026-12-09',
  },
  {
    id: 'class10-english-blueprint-2027',
    title: 'Class 10 English Blueprint 2027',
    classLevel: 'Class 10',
    subject: 'English',
    category: 'Notes',
    description: 'Section-wise marks, paper pattern, writing formats and chapter-wise notes for English (184).',
    file: '/downloads/toppers-code-class10-english-blueprint-notes-2027.pdf',
    preview: '/assets/download-previews/toppers-code-class10-english-blueprint-notes-2027.webp',
    pages: 44,
    sizeMB: 1.4,
    added: '2026-12-09',
  },
  {
    id: 'class10-sst-blueprint-2027',
    title: 'Class 10 SST Blueprint 2027',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'Notes',
    description: 'History, Geography, Political Science and Economics: marks, important pictures, map work and solved board questions.',
    file: '/downloads/toppers-code-class10-sst-blueprint-notes-2027.pdf',
    preview: '/assets/download-previews/toppers-code-class10-sst-blueprint-notes-2027.webp',
    pages: 36,
    sizeMB: 10.6,
    added: '2026-12-09',
  },
  {
    id: 'maths-board-time-plan',
    title: 'Maths Board Paper Time Plan',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Exam strategy',
    description: 'How to split the 3 hours section by section in the Maths board paper, and the order toppers follow (D, E, C, B, A).',
    file: '/downloads/toppers-code-maths-board-time-plan.pdf',
    preview: '/assets/download-previews/toppers-code-maths-board-time-plan.webp',
    pages: 3,
    sizeMB: 0.8,
    added: '2026-12-09',
  },
];

export function downloadHref(item) {
  return item.file || item.url;
}

export function isExternal(item) {
  return !item.file;
}

export function isNew(item, now = Date.now()) {
  const t = Date.parse(item.added + 'T00:00:00Z');
  return Number.isFinite(t) && now - t >= 0 && now - t < 30 * 86400000;
}

export function validateDownload(item) {
  const problems = [];
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id || '')) problems.push('id must be lowercase-with-dashes');
  for (const key of ['title', 'classLevel', 'subject', 'description']) if (typeof item[key] !== 'string' || !item[key].trim()) problems.push(`${key} is required`);
  if (!DOWNLOAD_CATEGORIES.includes(item.category)) problems.push(`category must be one of ${DOWNLOAD_CATEGORIES.join(', ')}`);
  if (Boolean(item.file) === Boolean(item.url)) problems.push('set exactly one of file or url');
  if (item.file && !/^\/downloads\/[A-Za-z0-9._-]+\.pdf$/.test(item.file)) problems.push('file must look like /downloads/name.pdf');
  if (item.url && !/^https:\/\/[^\s]+$/.test(item.url)) problems.push('url must start with https://');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.added || '') || !Number.isFinite(Date.parse(item.added))) problems.push('added must be YYYY-MM-DD');
  if (item.pages !== undefined && !(Number.isInteger(item.pages) && item.pages > 0)) problems.push('pages must be a positive whole number');
  if (item.preview !== undefined && !/^\/assets\/download-previews\/[A-Za-z0-9._-]+\.(?:webp|png|jpg)$/.test(item.preview)) problems.push('preview must look like /assets/download-previews/name.webp');
  if (item.sizeMB !== undefined && !(typeof item.sizeMB === 'number' && item.sizeMB > 0)) problems.push('sizeMB must be a positive number');
  if (item.file && item.sizeMB > 25) problems.push('files over 25 MB cannot be hosted on Cloudflare Pages; use url');
  return problems;
}

export function filterDownloads(items, { query = '', classLevel = 'all', subject = 'all', category = 'all' } = {}) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  return items.filter(item => {
    if (classLevel !== 'all' && item.classLevel !== classLevel) return false;
    if (subject !== 'all' && item.subject !== subject) return false;
    if (category !== 'all' && item.category !== category) return false;
    const haystack = [item.title, item.description, item.subject, item.classLevel, item.category].join(' ').toLowerCase();
    return words.every(w => haystack.includes(w));
  });
}

export function uniqueValues(items, key) {
  return [...new Set(items.map(i => i[key]))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

// "View" opens same-site PDFs in our own branded viewer (/view?f=<file name>),
// so the browser tab shows the Toppers logo instead of the browser's PDF icon.
// Drive / external links open as they are.
export function viewHref(item) {
  if (!item.file) return item.url;
  return '/view?f=' + encodeURIComponent(item.file.replace(/^\/downloads\//, ''));
}

// Turns the viewer's ?f= value back into a /downloads/ path. Only plain PDF
// file names inside /downloads/ are allowed; anything else returns null.
export function pdfPathFromParam(value) {
  const name = String(value || '').replace(/^\/?downloads\//, '');
  return /^[a-z0-9][a-z0-9._-]*\.pdf$/i.test(name) && !name.includes('..') ? '/downloads/' + name : null;
}
