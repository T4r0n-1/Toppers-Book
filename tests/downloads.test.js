import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { downloads, validateDownload, filterDownloads, isNew, uniqueValues, orderedValues, normalizeSubject, DOWNLOAD_SUBJECTS } from '../assets/downloads-data.js';

test('every listed PDF is valid, unique and its same-site file exists under 25 MiB', () => {
  assert.equal(new Set(downloads.map(d => d.id)).size, downloads.length);
  for (const item of downloads) {
    assert.deepEqual(validateDownload(item), [], item.id);
    if (item.file) {
      const path = new URL('..' + item.file, import.meta.url);
      assert.ok(existsSync(path), `${item.file} is missing`);
      assert.ok(statSync(path).size < 25 * 1024 * 1024, `${item.file} is over Cloudflare Pages' 25 MiB limit`);
    }
  }
});

const sample = [
  { id: 'a', title: 'Real Numbers notes', classLevel: 'Class 10', subject: 'Maths', category: 'Notes', description: 'HCF and LCM', file: '/downloads/a.pdf', added: '2026-12-01' },
  { id: 'b', title: 'Light formula sheet', classLevel: 'Class 10', subject: 'Science', category: 'Formula sheet', description: 'Mirror formula', url: 'https://example.com/b.pdf', added: '2026-01-01' },
  { id: 'c', title: 'Polynomials worksheet', classLevel: 'Class 9', subject: 'Maths', category: 'Worksheet', description: 'Zeroes', file: '/downloads/c.pdf', added: '2026-11-20' },
];

test('validation catches the common mistakes', () => {
  for (const item of sample) assert.deepEqual(validateDownload(item), []);
  assert.ok(validateDownload({ ...sample[0], url: 'https://x.com/a.pdf' }).some(p => p.includes('exactly one')));
  assert.ok(validateDownload({ ...sample[0], file: 'downloads/a.pdf' }).length);
  assert.ok(validateDownload({ ...sample[1], url: 'http://insecure.com/a.pdf' }).length);
  assert.ok(validateDownload({ ...sample[0], category: 'Random' }).length);
  assert.ok(validateDownload({ ...sample[0], sizeMB: 30 }).some(p => p.includes('25 MB')));
  assert.ok(validateDownload({ ...sample[0], id: 'Bad Id' }).length);
});

test('search and filters combine', () => {
  assert.deepEqual(filterDownloads(sample, { subject: 'Maths' }).map(i => i.id), ['a', 'c']);
  assert.deepEqual(filterDownloads(sample, { subject: 'Maths', classLevel: 'Class 9' }).map(i => i.id), ['c']);
  assert.deepEqual(filterDownloads(sample, { query: 'mirror' }).map(i => i.id), ['b']);
  assert.deepEqual(filterDownloads(sample, { query: 'real HCF' }).map(i => i.id), ['a']);
  assert.deepEqual(filterDownloads(sample, { category: 'Worksheet', subject: 'Science' }), []);
  assert.deepEqual(uniqueValues(sample, 'subject'), ['Maths', 'Science']);
});

test('NEW badge lasts 30 days', () => {
  const now = Date.parse('2026-12-08T12:00:00Z');
  assert.equal(isNew(sample[0], now), true);
  assert.equal(isNew(sample[1], now), false);
});

test('View opens same-site PDFs in the branded viewer and keeps external links', async () => {
  const { viewHref } = await import('../assets/downloads-data.js');
  assert.equal(viewHref({ file: '/downloads/toppers-code-class10-history-dates.pdf' }), '/view?f=toppers-code-class10-history-dates.pdf');
  assert.equal(viewHref({ url: 'https://drive.google.com/file/d/x/view' }), 'https://drive.google.com/file/d/x/view');
});

test('viewer only opens plain PDF names inside /downloads/', async () => {
  const { pdfPathFromParam } = await import('../assets/downloads-data.js');
  assert.equal(pdfPathFromParam('toppers-code-class10-history-dates.pdf'), '/downloads/toppers-code-class10-history-dates.pdf');
  assert.equal(pdfPathFromParam('/downloads/a.pdf'), '/downloads/a.pdf');
  for (const bad of [null, '', '../secret.pdf', 'a/b.pdf', 'https://evil.example/x.pdf', '//evil.example/x.pdf', 'notes.txt', '..pdf'])
    assert.equal(pdfPathFromParam(bad), null, String(bad));
});

test('every listed same-site PDF opens in the viewer', async () => {
  const { viewHref, pdfPathFromParam } = await import('../assets/downloads-data.js');
  for (const item of downloads.filter(d => d.file)) {
    const f = new URL(viewHref(item), 'https://x.test').searchParams.get('f');
    assert.equal(pdfPathFromParam(f), item.file);
  }
});

test('spellings of one subject share one tab, and listed PDFs already use the tab names', () => {
  for (const v of ['SST', 'Sst', ' social  study ', 'Social Studies', 'social science']) assert.equal(normalizeSubject(v), 'Social Science');
  assert.equal(normalizeSubject('maths'), 'Maths');
  assert.equal(normalizeSubject('All'), 'General');
  assert.equal(normalizeSubject('Sanskrit'), 'Sanskrit');
  assert.equal(normalizeSubject('constructor'), 'constructor');
  assert.equal(normalizeSubject(null), '');
  for (const item of downloads) assert.equal(normalizeSubject(item.subject), item.subject, item.id);
});

test('tabs follow the fixed order with unknown subjects last', () => {
  const items = ['Sanskrit', 'General', 'Science', 'Maths', 'Science'].map(subject => ({ subject }));
  assert.deepEqual(orderedValues(items, 'subject', DOWNLOAD_SUBJECTS), ['Maths', 'Science', 'General', 'Sanskrit']);
});
