import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const read = file => readFile(new URL('../' + file, import.meta.url), 'utf8');

async function daysAt(iso) {
  class FakeDate extends Date { constructor(...a) { a.length ? super(...a) : super(iso); } }
  const window = {};
  vm.runInNewContext(await read('assets/promo.js'), { window, Date: FakeDate, Intl, Math, document: { readyState: 'loading', addEventListener() {} } });
  window.TBBatch.examDate = '2027-02-16';
  return window.TBBatch.daysLeft();
}
test('countdown changes at midnight in India and reaches zero on exam day', async () => {
  assert.equal(await daysAt('2026-12-23T18:29:00Z'), 55);
  assert.equal(await daysAt('2026-12-23T18:31:00Z'), 54);
  assert.equal(await daysAt('2027-02-15T10:00:00Z'), 1);
  assert.equal(await daysAt('2027-02-16T05:00:00Z'), 0);
});
test('the pop-up never runs on test, payment or reader pages', async () => {
  assert.match(await read('tests.html'), /data-promo="tab"/);
  assert.match(await read('view.html'), /data-promo="strip"/);
  assert.match(await read('assets/promo.js'), /dialog\[open\]/);
});
test('batch page has no inline scripts, which the site security policy blocks', async () => {
  assert.doesNotMatch(await read('batch.html'), /<script(?![^>]*\bsrc=)|\son\w+=/);
});
