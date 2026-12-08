import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, statSync } from 'node:fs';
import { downloads, validateDownload, filterDownloads, isNew, uniqueValues } from '../assets/downloads-data.js';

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
