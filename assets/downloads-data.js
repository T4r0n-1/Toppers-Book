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
//   subject     one of DOWNLOAD_SUBJECTS (its tab on the page); a new subject gets its own tab
//   category    one of DOWNLOAD_CATEGORIES (its tab inside the subject)
//   description one or two short sentences
//   file | url  same-site '/downloads/....pdf' path OR an https:// link
//   pages       optional number
//   sizeMB      optional number, e.g. 2.4
//   added       'YYYY-MM-DD'; items added in the last 30 days get a NEW badge
//   preview     optional first-page picture, '/assets/download-previews/<name>.webp'
//               (make it with: pdftoppm -f 1 -l 1 -scale-to-x 560 -scale-to-y -1 -png file.pdf out)

// Subject tabs on the page and the Subject choices in the admin panel, in this order.
// 'General' is for PDFs that help in every subject (exam plans, answer writing).
export const DOWNLOAD_SUBJECTS = ['Maths', 'Science', 'Social Science', 'English', 'Hindi', 'General'];

// Type tabs inside a subject and the Type choices in the admin panel, in this order.
export const DOWNLOAD_CATEGORIES = ['Notes', 'Important diagrams', 'Important questions', 'Case-based questions', 'PYQs', 'Formula sheet', 'Sample paper', 'Worksheet', 'Mind map', 'Exam strategy', 'Other'];

const SUBJECT_ALIASES = {
  math: 'Maths', mathematics: 'Maths',
  sst: 'Social Science', 'social study': 'Social Science', 'social studies': 'Social Science',
  all: 'General', 'all subjects': 'General',
};

// 'SST', 'Sst' and 'Social Study' all become 'Social Science', so one subject never gets two tabs.
export function normalizeSubject(value) {
  const text = String(value ?? '').replace(/\s+/g, ' ').trim();
  const key = text.toLowerCase();
  return DOWNLOAD_SUBJECTS.find(s => s.toLowerCase() === key) || (Object.hasOwn(SUBJECT_ALIASES, key) ? SUBJECT_ALIASES[key] : text);
}

export const downloads = [
  {
    id: 'class10-ap-ka-sum-1-baat-se',
    title: 'AP ka Sum 1 Baat se',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Important questions',
    description: 'Sum = kitne number × average. AP ke sum ke 5 formule ek page par + 16 CBSE board questions (2022 se 2026), poore solution ke saath.',
    file: '/downloads/toppers-code-class10-ap-ka-sum-1-baat-se.pdf',
    preview: '/assets/download-previews/toppers-code-class10-ap-ka-sum-1-baat-se.webp',
    pages: 10,
    sizeMB: 0.2,
    added: '2026-12-31',
  },
  {
    id: 'class10-metals-and-non-metals-full-notes',
    title: 'Metals and Non-metals Full Notes',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Poore chapter ke notes: reactivity series, 29 equations ek page par, diagrams, aur 14 CBSE board questions (2025 aur 2026) answer ke saath.',
    file: '/downloads/toppers-code-class10-metals-and-non-metals-full-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-metals-and-non-metals-full-notes.webp',
    pages: 16,
    sizeMB: 0.2,
    added: '2026-12-31',
  },
  {
    id: 'class10-carbon-compounds-24-naam',
    title: 'Carbon Compounds 24 Naam',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important questions',
    description: 'Carbon compounds ke 24 naam ek page par, har naam ki structure, aur 13 CBSE board questions (2023 se 2026) answer ke saath.',
    file: '/downloads/toppers-code-class10-carbon-compounds-24-naam.pdf',
    preview: '/assets/download-previews/toppers-code-class10-carbon-compounds-24-naam.webp',
    pages: 10,
    sizeMB: 0.5,
    added: '2026-12-29',
  },
  {
    id: 'class10-surface-area-and-volume-11-formule',
    title: 'Surface Area and Volume 11 Formule',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Important questions',
    description: '1 circle se 11 formule, ek page par + 11 solved CBSE board questions.',
    file: '/downloads/toppers-code-class10-surface-area-and-volume-11-formule.pdf',
    preview: '/assets/download-previews/toppers-code-class10-surface-area-and-volume-11-formule.webp',
    pages: 8,
    sizeMB: 0.2,
    added: '2026-12-29',
  },
  {
    id: 'class10-roz-ki-life-ki-science',
    title: 'Roz ki Life ki Science',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important questions',
    description: 'Chips, cake, tooth decay, honey-bee, achaar: 11 solved CBSE board questions, reason ke saath.',
    file: '/downloads/toppers-code-class10-roz-ki-life-ki-science.pdf',
    preview: '/assets/download-previews/toppers-code-class10-roz-ki-life-ki-science.webp',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-28',
  },
  {
    id: 'class10-brain-aur-body',
    title: 'Brain aur Body',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important questions',
    description: 'Control and Coordination: brain ka map, hormones table aur 11 solved CBSE board questions.',
    file: '/downloads/toppers-code-class10-brain-aur-body.pdf',
    preview: '/assets/download-previews/toppers-code-class10-brain-aur-body.webp',
    pages: 7,
    sizeMB: 0.4,
    added: '2026-12-27',
  },
  {
    id: 'class10-trigonometry-9-formule',
    title: 'Trigonometry 9 Formule',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Formula sheet',
    description: '9 trigonometry identity formule sirf 1 se, value table, prove karne ke 5 rule aur 12 asli CBSE board questions (2025, 2026) poore solution ke saath.',
    file: '/downloads/toppers-code-class10-trigonometry-9-formule.pdf',
    preview: '/assets/download-previews/toppers-code-class10-trigonometry-9-formule.webp',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-27',
  },
  {
    id: 'class10-analytical-paragraph',
    title: 'Analytical Paragraph',
    classLevel: 'Class 10',
    subject: 'English',
    category: 'Important questions',
    description: 'Ek format, sirf 5 blanks badlo. 7 full answers: table, pie chart aur bina graph wale questions, asli CBSE questions ke saath.',
    file: '/downloads/toppers-code-class10-analytical-paragraph.pdf',
    preview: '/assets/download-previews/toppers-code-class10-analytical-paragraph.webp',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-27',
  },
  {
    id: 'class10-order-letter',
    title: 'Order Letter',
    classLevel: 'Class 10',
    subject: 'English',
    category: 'Important questions',
    description: 'Class 10 English placing an order letter: one letter to learn and 5 full letters on real board questions.',
    file: '/downloads/toppers-code-class10-order-letter.pdf',
    preview: '/assets/download-previews/toppers-code-class10-order-letter.webp',
    pages: 10,
    sizeMB: 0.2,
    added: '2026-12-26',
  },
  {
    id: 'class10-letter-to-editor',
    title: 'Letter to Editor',
    classLevel: 'Class 10',
    subject: 'English',
    category: 'Important questions',
    description: 'Class 10 English letter to the editor: one letter to learn, 4 full letters and ready blanks for 12 more board topics.',
    file: '/downloads/toppers-code-class10-letter-to-editor.pdf',
    preview: '/assets/download-previews/toppers-code-class10-letter-to-editor.webp',
    pages: 11,
    sizeMB: 0.2,
    added: '2026-12-26',
  },
  {
    id: 'class10-physics-7-formulas',
    title: 'Physics 7 Formulas',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Formula sheet',
    description: 'Class 10 Physics one page formula sheet, sign and unit rules, and 18 solved numericals: lens, mirror, power, circuits.',
    file: '/downloads/toppers-code-class10-physics-7-formulas.pdf',
    preview: '/assets/download-previews/toppers-code-class10-physics-7-formulas.webp',
    pages: 9,
    sizeMB: 0.2,
    added: '2026-12-25',
  },
  {
    id: 'class10-heredity-white-flower',
    title: 'Heredity: White Flower',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important questions',
    description: 'Class 10 Science Chapter 8: all Mendel crosses, the 16-box table, sex determination and 16 solved questions.',
    file: '/downloads/toppers-code-class10-heredity-white-flower.pdf',
    preview: '/assets/download-previews/toppers-code-class10-heredity-white-flower.webp',
    pages: 9,
    sizeMB: 0.2,
    added: '2026-12-25',
  },
  {
    id: 'class10-electricity-bulb-dim',
    title: 'Electricity: Bulb Dim',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important questions',
    description: 'Class 10 Science Chapter 11: all formulas and 13 solved questions on resistance, series-parallel, power, heating and fuse.',
    file: '/downloads/toppers-code-class10-electricity-bulb-dim.pdf',
    preview: '/assets/download-previews/toppers-code-class10-electricity-bulb-dim.webp',
    pages: 8,
    sizeMB: 0.2,
    added: '2026-12-24',
  },
  {
    id: 'class10-50-day-revision-plan',
    title: '50 Day Revision Plan: Maths and Science',
    classLevel: 'Class 10',
    subject: 'General',
    category: 'Exam strategy',
    description: 'All 27 Maths and Science chapters planned week by week from 28 December to 15 February, with board questions, tick boxes and sample paper days.',
    file: '/downloads/toppers-code-class10-50-day-revision-plan.pdf',
    preview: '/assets/download-previews/toppers-code-class10-50-day-revision-plan.png',
    pages: 11,
    sizeMB: 0.2,
    added: '2026-12-24',
  },
  {
    id: 'class10-kitne-marks-milenge',
    title: 'Kitne Marks Milenge',
    classLevel: 'Class 10',
    subject: 'General',
    category: 'Exam strategy',
    description: '9 copies ki checking CBSE ki official marking scheme se (Science + SST): marks kahan kate aur full marks answer kya hai.',
    file: '/downloads/toppers-code-class10-kitne-marks-milenge.pdf',
    preview: '/assets/download-previews/toppers-code-class10-kitne-marks-milenge.webp',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-23',
  },
  {
    id: 'class10-dice-probability',
    title: 'Dice Probability',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Important questions',
    description: '2 dice ki poori 6 × 6 table, har sum ka chance, aur dice, coins, cards ke 11 solved questions.',
    file: '/downloads/toppers-code-class10-dice-probability.pdf',
    preview: '/assets/download-previews/toppers-code-class10-dice-probability.webp',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-23',
  },
  {
    id: 'class10-how-to-think-case-study',
    title: 'How to Think Case Study',
    classLevel: 'Class 10',
    subject: 'General',
    category: 'Exam strategy',
    description: 'Case study ko 3 steps mein todna seekho: 9 solved case studies (Maths + Science), part map, 8 minute time rule aur 2 practice cases with answer key.',
    file: '/downloads/toppers-code-class10-how-to-think-case-study.pdf',
    preview: '/assets/download-previews/toppers-code-class10-how-to-think-case-study.webp',
    pages: 9,
    sizeMB: 0.2,
    added: '2026-12-23',
  },
  {
    id: 'class10-irrational-proofs',
    title: 'Irrational Number Proofs (√2, √3, √5)',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Important questions',
    description: 'Real Numbers: full proofs of √2, √3 and √5, plus the "given that" board questions. 10 questions solved the way you should write them in the exam.',
    file: '/downloads/toppers-code-class10-irrational-proofs.pdf',
    preview: '/assets/download-previews/toppers-code-class10-irrational-proofs.webp',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-23',
  },
  {
    id: 'class10-how-to-think-command-words',
    title: 'Command Words: How to Write Every Answer',
    classLevel: 'Class 10',
    subject: 'General',
    category: 'Exam strategy',
    description: 'State, Explain, Why, Justify: how to answer each command word. Cheat sheet, 16 solved Science and SST questions, a time rule and a practice test.',
    file: '/downloads/toppers-code-class10-how-to-think-command-words.pdf',
    preview: '/assets/download-previews/toppers-code-class10-how-to-think-command-words.webp',
    pages: 10,
    sizeMB: 0.2,
    added: '2026-12-22',
  },
  {
    id: 'class10-acid-reactions',
    title: 'Acids: 5 Important Reactions',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Acids, Bases and Salts: how HCl reacts with water, metals, carbonates, bases and metal oxides. Balanced equations and 13 solved questions.',
    file: '/downloads/toppers-code-class10-acid-reactions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-acid-reactions.png',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-22',
  },
  {
    id: 'class10-industrial-pollution-geography',
    title: 'Industrial Pollution Important Questions',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'Important questions',
    description: 'Geography: the 4 types of industrial pollution and how to control them, with 7 model answers to repeated board questions (2023–2026).',
    file: '/downloads/toppers-code-class10-industrial-pollution-geography.pdf',
    preview: '/assets/download-previews/toppers-code-class10-industrial-pollution-geography.png',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-22',
  },
  {
    id: 'class10-civil-disobedience-important-questions',
    title: 'Civil Disobedience Movement Important Questions',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'Important questions',
    description: 'History: the Salt March, why each group joined, the role of women and the limits of the movement. 7 model answers to repeated board questions (2023–2026).',
    file: '/downloads/toppers-code-class10-civil-disobedience-important-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-civil-disobedience-important-questions.png',
    pages: 8,
    sizeMB: 0.2,
    added: '2026-12-21',
  },
  {
    id: 'class10-money-and-credit-all-important-questions',
    title: 'Money and Credit Important Questions',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'Important questions',
    description: 'Economics: formal and informal credit, RBI, cooperatives, self-help groups and collateral, with 9 model answers to repeated board questions (2023–2026).',
    file: '/downloads/toppers-code-class10-money-and-credit-all-important-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-money-and-credit-all-important-questions.png',
    pages: 7,
    sizeMB: 0.2,
    added: '2026-12-21',
  },
  {
    id: 'class10-sports-day-flag-important-question-maths',
    title: 'Sports Day Flags Case Study',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Case-based questions',
    description: 'Coordinate Geometry: the section formula case study solved step by step, with a fraction-to-ratio table and 6 practice questions with answers.',
    file: '/downloads/toppers-code-class10-sports-day-flag-important-question-maths.pdf',
    preview: '/assets/download-previews/toppers-code-class10-sports-day-flag-important-question-maths.png',
    pages: 8,
    sizeMB: 0.4,
    added: '2026-12-20',
  },
  {
    id: 'class10-political-parties-notes',
    title: 'Political Parties Important Questions',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'Important questions',
    description: 'Political Science: 7 functions, 4 challenges, reforms and party systems, with 9 model answers to repeated board questions (2023–2026).',
    file: '/downloads/toppers-code-class10-political-parties-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-political-parties-notes.png',
    pages: 9,
    sizeMB: 0.2,
    added: '2026-12-20',
  },
  {
    id: 'class10-mirror-sign-convection',
    title: 'Mirror and Lens Sign Convention',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Light: understand + and − signs from one graph chart for mirrors and lenses, then practise with 12 solved board numericals and case studies.',
    file: '/downloads/toppers-code-class10-mirror-sign-convection.pdf',
    preview: '/assets/download-previews/toppers-code-class10-mirror-sign-convection.png',
    pages: 12,
    sizeMB: 0.5,
    added: '2026-12-20',
  },
  {
    id: 'class10-sample-paper-plan',
    title: 'How to Use Sample Papers',
    classLevel: 'Class 10',
    subject: 'General',
    category: 'Exam strategy',
    description: 'A 3-phase plan for sample papers: rules for solving, self-checking with the marking scheme, mistake notebook, week-wise timetable and score tracker.',
    file: '/downloads/toppers-code-class10-sample-paper-plan.pdf',
    preview: '/assets/download-previews/toppers-code-class10-sample-paper-plan.png',
    pages: 10,
    sizeMB: 0.5,
    added: '2026-12-19',
  },
  {
    id: 'class10-uv-table-lens-mirror',
    title: 'u-v Table Case Study: Lens and Mirror',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Case-based questions',
    description: 'Light: solve any u-v table case study in 3 steps. A table of all 6 cases and 10 real board questions solved step by step.',
    file: '/downloads/toppers-code-class10-uv-table-lens-mirror.pdf',
    preview: '/assets/download-previews/toppers-code-class10-uv-table-lens-mirror.png',
    pages: 11,
    sizeMB: 0.4,
    added: '2026-12-19',
  },
  {
    id: 'class10-leafy-ball-fountain-full-solution',
    title: 'Leafy Ball Fountain Case Study',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Case-based questions',
    description: 'Surface Areas and Volumes: the CBSE 2026 case study with every part solved (OR part too), 4 common mistakes and 6 practice questions with answers.',
    file: '/downloads/toppers-code-class10-leafy-ball-fountain-full-solution.pdf',
    preview: '/assets/download-previews/toppers-code-class10-leafy-ball-fountain-full-solution.png',
    pages: 8,
    sizeMB: 0.6,
    added: '2026-12-18',
  },
  {
    id: 'class10-circle-full-chapter',
    title: 'Circles Full Chapter Notes',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Proofs of both theorems, the 3 board question patterns and 13 real board questions solved step by step.',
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
    description: 'Angles, ratios and identities on easy cheat sheets, with solved board questions (34 PYQs).',
    file: '/downloads/toppers-code-class10-trigonometry-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-trigonometry-notes.png',
    pages: 21,
    sizeMB: 1,
    added: '2026-12-17',
  },
  {
    id: 'class10-science-revision-notes',
    title: 'Science Full Revision Notes',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'All 13 chapters in one notebook: key ideas, important questions with full solutions and labelled diagrams.',
    file: '/downloads/toppers-code-class10-science-revision-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-science-revision-notes.png',
    pages: 69,
    sizeMB: 0.3,
    added: '2026-12-17',
  },
  {
    id: 'class10-human-eye-colourful-world',
    title: 'Human Eye and Colourful World Important Questions',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important questions',
    description: 'The full chapter with 31 solved board questions: parts of the eye, 3 defects, prism, rainbow and colour of the sky. 15 diagrams.',
    file: '/downloads/toppers-code-class10-human-eye-colourful-world.pdf',
    preview: '/assets/download-previews/toppers-code-class10-human-eye-colourful-world.png',
    pages: 28,
    sizeMB: 0.3,
    added: '2026-12-17',
  },
  {
    id: 'class10-potato-race-full-solution',
    title: 'Potato Race Case Study',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Case-based questions',
    description: 'Arithmetic Progressions: the CBSE 2026 case study with every part solved, a trip-by-trip table, a shortcut check and 6 practice questions with answers.',
    file: '/downloads/toppers-code-class10-potato-race-full-solution.pdf',
    preview: '/assets/download-previews/toppers-code-class10-potato-race-full-solution.png',
    pages: 9,
    sizeMB: 0.5,
    added: '2026-12-16',
  },
  {
    id: 'class10-chemistry-all-important-diagrams',
    title: 'Chemistry Important Diagrams',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important diagrams',
    description: '12 important diagrams and structures with steps to draw them, plus 21 solved board questions.',
    file: '/downloads/toppers-code-class10-chemistry-all-important-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-chemistry-all-important-diagrams.png',
    pages: 19,
    sizeMB: 0.2,
    added: '2026-12-16',
  },
  {
    id: 'class10-biology-all-important-diagrams',
    title: 'Biology Important Diagrams',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important diagrams',
    description: '10 important diagrams with steps to draw and label them, plus 20 solved board questions.',
    file: '/downloads/toppers-code-class10-biology-all-important-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-biology-all-important-diagrams.png',
    pages: 21,
    sizeMB: 0.2,
    added: '2026-12-15',
  },
  {
    id: 'class10-physics-all-important-diagrams',
    title: 'Physics Important Diagrams',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important diagrams',
    description: '7 important diagrams, each shown the right way and the wrong way, plus 23 solved questions.',
    file: '/downloads/toppers-code-class10-physics-all-important-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-physics-all-important-diagrams.png',
    pages: 23,
    sizeMB: 0.7,
    added: '2026-12-15',
  },
  {
    id: 'class10-cbq-ch-1-chemistry',
    title: 'Chemical Reactions and Equations Case-Based Questions',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Case-based questions',
    description: 'Chemistry Chapter 1: 29 solved questions, 10 experiment diagrams and a clue-word table to spot the reaction.',
    file: '/downloads/toppers-code-class10-cbq-ch-1-chemistry.pdf',
    preview: '/assets/download-previews/toppers-code-class10-cbq-ch-1-chemistry.png',
    pages: 18,
    sizeMB: 0.2,
    added: '2026-12-14',
  },
  {
    id: 'class10-cheat-sheet-of-lens-ray-diagrams',
    title: 'Lens Ray Diagrams Cheat Sheet',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Important diagrams',
    description: 'Light: all 6 convex lens cases and the concave lens with ray diagrams, real-life uses and 9 solved board questions.',
    file: '/downloads/toppers-code-class10-cheat-sheet-of-lens-ray-diagrams.pdf',
    preview: '/assets/download-previews/toppers-code-class10-cheat-sheet-of-lens-ray-diagrams.png',
    pages: 13,
    sizeMB: 0.7,
    added: '2026-12-14',
  },
  {
    id: 'class10-mirror-notes',
    title: 'Concave and Convex Mirror Notes',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Notes',
    description: 'Light: all 6 concave mirror cases and the convex mirror with ray diagrams, real-life uses and 8 solved board questions.',
    file: '/downloads/toppers-code-class10-mirror-notes.pdf',
    preview: '/assets/download-previews/toppers-code-class10-mirror-notes.png',
    pages: 12,
    sizeMB: 0.8,
    added: '2026-12-13',
  },
  {
    id: 'class10-all-four-salts-case-based-questions',
    title: 'Salts Case-Based Questions',
    classLevel: 'Class 10',
    subject: 'Science',
    category: 'Case-based questions',
    description: 'Acids, Bases and Salts: the 4 chemicals made from common salt, how to attempt a case study, and 13 board-type questions solved step by step.',
    file: '/downloads/toppers-code-class10-all-four-salts-case-based-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-all-four-salts-case-based-questions.png',
    pages: 9,
    sizeMB: 0.2,
    added: '2026-12-13',
  },
  {
    id: 'class10-all-triangles-theorems',
    title: 'Triangles Theorem Notes',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Full proof of the Basic Proportionality Theorem (BPT), the 4 board question patterns and 10 real board questions solved.',
    file: '/downloads/toppers-code-class10-all-triangles-theorems.pdf',
    preview: '/assets/download-previews/toppers-code-class10-all-triangles-theorems.png',
    pages: 11,
    sizeMB: 0.2,
    added: '2026-12-12',
  },
  {
    id: 'class10-sst-repeated-questions',
    title: 'SST Repeat Questions ka Code',
    classLevel: 'Class 10',
    subject: 'Social Science',
    category: 'PYQs',
    description: 'From 36 CBSE board papers (2023–2026): a repeat meter for all 17 chapters, plus real board questions with answers.',
    file: '/downloads/toppers-code-class10-sst-repeated-questions.pdf',
    preview: '/assets/download-previews/toppers-code-class10-sst-repeated-questions.png',
    pages: 24,
    sizeMB: 0.2,
    added: '2026-12-12',
  },
  {
    id: 'class10-boat-stream-question-notes',
    title: 'Boat and Stream Notes',
    classLevel: 'Class 10',
    subject: 'Maths',
    category: 'Notes',
    description: 'Upstream and downstream with one simple rule, a question solved step by step, and practice with answers.',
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

// Values that are really used, in the fixed tab order; unknown ones go at the end.
export function orderedValues(items, key, order) {
  const rank = v => { const i = order.indexOf(v); return i < 0 ? order.length : i; };
  return uniqueValues(items, key).sort((a, b) => rank(a) - rank(b));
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
