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

export const DOWNLOAD_CATEGORIES = ['Notes', 'Formula sheet', 'PYQs', 'Sample paper', 'Worksheet', 'Mind map', 'Other'];

export const downloads = [
  // Example (remove the // to use):
  // {
  //   id: 'class10-maths-formula-sheet',
  //   title: 'Class 10 Maths — All Formulas in One Sheet',
  //   classLevel: 'Class 10',
  //   subject: 'Maths',
  //   category: 'Formula sheet',
  //   description: 'Every important formula from all 14 chapters, arranged chapter-wise for quick revision.',
  //   file: '/downloads/class10-maths-formula-sheet.pdf',
  //   pages: 6,
  //   sizeMB: 1.2,
  //   added: '2026-12-08',
  // },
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
