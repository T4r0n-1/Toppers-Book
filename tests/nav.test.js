import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
const pages = ['index', 'batch', 'downloads', 'tests', 'practice', 'pack', 'corrections', 'terms', 'privacy', 'refunds', 'digital-access', 'view', '404'];
const links = ['/#collection', '/pack.html', '/downloads.html', '/tests.html', '/practice.html', '/batch.html'];

test('every public page has the same tabs, and marks its own', async () => {
  for (const page of pages) {
    const html = await read(page + '.html');
    const row = html.match(/<(div|nav) class="nav-links[^>]*>(.*?)<\/\1>/)?.[2];
    assert.ok(row, page + ' has tabs');
    assert.deepEqual([...row.matchAll(/href="([^"]+)"/g)].map(m => m[1].replace(/^#/, '/#')), links, page);
    assert.deepEqual([...row.matchAll(/href="([^"]+)"[^>]*aria-current="page"/g)].map(m => m[1]), links.filter(l => l === `/${page}.html`), page);
    assert.match(html, /assets\/nav\.js/); assert.match(html, /assets\/promo\.js/); // promo.js removes the batch tab after the boards start
  }
});
