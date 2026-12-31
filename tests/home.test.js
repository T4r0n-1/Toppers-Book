import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { SAMPLES } from '../assets/home.js';
import { tests } from '../assets/tests-data.js';

const html = await readFile(new URL('../index.html', import.meta.url), 'utf8');
test('the questions to try on home are the same as in the chapter tests', () => {
  const all = tests.flatMap(t => t.questions);
  for (const { from, ...s } of SAMPLES) { const real = all.find(q => q.q === s.q); assert.ok(real, from); for (const k of ['options', 'answer', 'explanation']) assert.deepEqual(s[k], real[k], from); }
});
test('every link in the row under the packs opens a part of the page', () => {
  const row = html.match(/<nav class="jump.*?<\/nav>/s)[0];
  const ids = [...row.matchAll(/href="#([\w-]+)"/g)].map(m => m[1]); assert.equal(ids.length, 5);
  for (const id of ids) assert.match(html, new RegExp(`<section[^>]* id="${id}"`));
});
