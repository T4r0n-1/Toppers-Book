import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
const pages = ['index', 'batch', 'downloads', 'tests', 'practice', 'pack', 'packs', 'sst', 'corrections', 'terms', 'privacy', 'refunds', 'digital-access', 'view', '404'];
const links = ['/tests.html', '/packs.html', '/downloads.html', '/#collection', '/batch.html'];

test('every public page has the same tabs, and marks its own', async () => {
  for (const page of pages) {
    const html = await read(page + '.html');
    const row = html.match(/<(div|nav) class="nav-links[^>]*>(.*?)<\/\1>/)?.[2];
    assert.ok(row, page + ' has tabs');
    assert.deepEqual([...row.matchAll(/href="([^"]+)"/g)].map(m => m[1].replace(/^#/, '/#')), links, page);
    const own = { practice: '/tests.html', pack: '/packs.html', sst: '/packs.html' }[page] || `/${page}.html`; // Maths practice is inside the MCQ Tests tab, and each buy page inside the Revision Pack tab
    assert.deepEqual([...row.matchAll(/href="([^"]+)"[^>]*aria-current=/g)].map(m => m[1]), links.filter(l => l === own), page);
    assert.match(html, /assets\/nav\.js/); assert.match(html, /assets\/promo\.js/); // promo.js removes the batch tab after the boards start
  }
});

test('MCQ Tests and Maths practice share one tab, with a switch between them', async () => {
  for (const page of ['tests', 'practice']) {
    const row = (await read(page + '.html')).match(/<div class="kind-switch".*?<\/div>/)?.[0];
    assert.ok(row, page);
    assert.deepEqual([...row.matchAll(/href="([^"]+)"/g)].map(m => m[1]), ['/tests.html', '/practice.html']);
    assert.match(row, new RegExp(`href="/${page}\\.html" aria-current="page"`));
  }
});

test('home opens with the pack, and the book hero is ready for when the offer ends', async () => {
  const html = await read('index.html');
  assert.match(html, /data-hero="pack">/); assert.match(html, /data-hero="book" hidden/);
  assert.match(await read('assets/pack.js'), /dataset\.hero === 'pack'\) !== offerOn\(\)/);
});

test('the social accounts are safe links, and every page loads them', async () => {
  const { SOCIAL } = await import('../assets/social.js');
  assert.deepEqual(SOCIAL.slice(0, 2).map(s => s.url), ['https://www.youtube.com/@topperscode', 'https://www.instagram.com/toppers_code/']);
  const code = await read('assets/social.js');
  for (const s of SOCIAL) { assert.match(s.url, /^https:\/\//); assert.match(code, new RegExp(`^  ${s.id}: '<`, 'm'), s.id + ' has an icon'); }
  assert.match(await read('assets/nav.js'), /assets\/social\.js/);
});
