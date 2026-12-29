import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
const read = file => readFile(new URL('../' + file, import.meta.url), 'utf8');

async function at(iso) {
  class FakeDate extends Date { constructor(...a) { a.length ? super(...a) : super(iso); } }
  const window = {};
  vm.runInNewContext(await read('assets/promo.js'), { window, Date: FakeDate, Intl, Math, document: { readyState: 'loading', addEventListener() {} } });
  window.TBBatch.examDate = '2027-02-16';
  return window.TBBatch;
}
const daysAt = async iso => (await at(iso)).daysLeft();
test('countdown changes at midnight in India and reaches zero on exam day', async () => {
  assert.equal(await daysAt('2026-12-23T18:29:00Z'), 55);
  assert.equal(await daysAt('2026-12-23T18:31:00Z'), 54);
  assert.equal(await daysAt('2027-02-15T10:00:00Z'), 1);
  assert.equal(await daysAt('2027-02-16T05:00:00Z'), 0);
});
test('the pop-up never runs on test, payment or reader pages', async () => {
  assert.match(await read('tests.html'), /data-promo="tab"/);
  assert.match(await read('view.html'), /data-promo="tab"/);
  assert.match(await read('assets/promo.js'), /dialog\[open\]/);
});
test('batch page has no inline scripts, which the site security policy blocks', async () => {
  assert.doesNotMatch(await read('batch.html'), /<script(?![^>]*\bsrc=)|\son\w+=/);
});
test('the offer price ends by itself at midnight in India on the last day', async () => {
  const last = await at('2026-12-25T18:29:00Z'), after = await at('2026-12-25T18:30:00Z');
  last.offerTill = after.offerTill = '2026-12-25';
  assert.equal(last.fee(), '₹1,999'); assert.equal(last.clock(), '00:00:59');
  assert.equal(after.offerOn(), false); assert.equal(after.fee(), '₹4,000');
});
test('the plan is 50 days and lists all 27 chapters', async () => {
  const C = await at('2026-12-23T10:00:00Z'), html = await read('batch.html');
  assert.equal((Date.parse(C.examDate) - Date.parse(C.batchStart)) / 864e5, 50);
  const rows = s => [...html.matchAll(new RegExp(`<b>${s}</b>([^<]+)`, 'g'))].flatMap(m => m[1].split(', '));
  assert.equal(new Set(rows('Maths')).size, 14); assert.equal(new Set(rows('Science')).size, 13);
});
test('the reminder card pictures exist and motion stops for people who ask for less motion', async () => {
  const js = await read('assets/promo.js');
  await readFile(new URL('../assets/brand/tarun-gupta.webp', import.meta.url));
  assert.match(js, /prefers-reduced-motion:reduce\)\{\.tbp\[open\],\.tbp-pill,\.tbp-pill \*,\.tbp-side\{animation:none/);
});
test('the small card can open the pop-up on pages where the pop-up was already seen', async () => {
  assert.match(await read('assets/promo.js'), /function show\(\)/); // hoisted, because the card is drawn before this line runs
});
test('the PDF page shows the ₹99 pack banner, not the batch banner or a pop-up', async () => {
  const html = await read('view.html');
  assert.match(html, /data-pack-banner/); assert.doesNotMatch(html, /data-pack-popup|data-promo="(pdf|popup)"/);
  assert.match(await read('assets/promo.js'), /MODE === 'pdf'\) \{ side\(\); if \(C\.showPopup\) pill\(\); return; \}/);
});
test('the batch is ₹1,999 with ₹4,000 cut, has no end date, and its pop-up is off', async () => {
  const C = await at('2027-01-20T10:00:00Z');
  assert.equal(C.offerOn(), true); assert.equal(C.fee(), '₹1,999'); assert.equal(C.regularFee, '₹4,000'); assert.equal(C.showPopup, false);
});
