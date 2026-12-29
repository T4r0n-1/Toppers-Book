import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { DatabaseSync } from 'node:sqlite';
import { onRequest } from '../functions/api/[[path]].js';
import { DAILY_LIMIT, deleteReview, listReviews, saveReview } from '../functions/_lib/reviews.js';

const database = () => {
  const sql = new DatabaseSync(':memory:');
  return { sql, prepare: q => ({ args: [], bind(...a) { this.args = a; return this; }, async first() { return sql.prepare(q).get(...this.args) ?? null; }, async run() { return sql.prepare(q).run(...this.args); }, async all() { return { results: sql.prepare(q).all(...this.args) }; } }) };
};
const fail = (status, message) => { throw Object.assign(new Error(message), { status }); };
const good = { rating: 5, review: '  Bahut   accha test ', name: 'Riya', testId: 'maths-real-numbers-1', score: 4, total: 5 };
const post = (body, origin = 'https://site.test') => new Request('https://site.test/api/reviews', { method: 'POST', headers: { Origin: origin, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

test('a review is saved for the owner, with nothing that identifies the student', async () => {
  const DB = database(), response = await onRequest({ request: post(good), env: { DB } });
  assert.equal(response.status, 200); assert.deepEqual(await response.json(), { saved: true });
  const { reviews } = await listReviews({ DB }, fail);
  assert.equal(reviews.length, 1); assert.equal(reviews[0].review, 'Bahut accha test');
  assert.deepEqual(Object.keys(reviews[0]).sort(), ['createdAt', 'id', 'name', 'rating', 'review', 'score', 'testId', 'total']);
  await deleteReview({ id: reviews[0].id }, { DB }, fail);
  assert.equal((await listReviews({ DB }, fail)).reviews.length, 0);
});

test('bad reviews, contact details and other websites are refused', async () => {
  const env = { DB: database() };
  for (const change of [{ rating: 0 }, { rating: 6 }, { rating: '5' }, { review: ' ' }, { review: 'a'.repeat(401) }, { name: 'x'.repeat(21) }, { review: 'call 98765 43210' }, { review: 'mail me a@b.com' }, { review: 'see https://x.test' }, { name: '9876543210' }, { testId: '../x' }, { score: 6 }, { total: 0 }])
    assert.equal((await onRequest({ request: post({ ...good, ...change }), env })).status, 400, JSON.stringify(change));
  assert.equal((await onRequest({ request: post(good, 'https://other.test'), env })).status, 403);
  assert.equal((await onRequest({ request: new Request('https://site.test/api/reviews'), env })).status, 405);
  assert.equal((await onRequest({ request: post({ ...good, review: 'Got 14/15 in 20 min, 100% useful' }), env })).status, 200);
});

test('reviews have a daily limit, and only the owner can list or delete them', async () => {
  const DB = database(); await saveReview(good, { DB }, fail, 1000);
  DB.sql.exec(`WITH RECURSIVE n(i) AS (SELECT 1 UNION ALL SELECT i+1 FROM n WHERE i < ${DAILY_LIMIT - 1}) INSERT INTO student_reviews (rating, review, first_name, test_id, score, total, created_at) SELECT 5, 'ok', '', 't', 1, 1, 1000 FROM n`);
  await assert.rejects(saveReview(good, { DB }, fail, 1001), { status: 429 });
  await saveReview(good, { DB }, fail, 1000 + 86401);
  for (const method of ['GET', 'POST']) assert.equal((await onRequest({ request: new Request('https://site.test/api/admin/reviews', { method, headers: { Origin: 'https://site.test' } }), env: { DB, ADMIN_EMAILS: 'a@b.test' } })).status, 401);
});

test('both results pages ask for a review and say it may be shown', async () => {
  const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
  for (const page of ['tests', 'practice']) { assert.match(await read(page + '.html'), /id="review-ask" hidden/); assert.match(await read(`assets/${page}.js`), /askReview\(\$\('#review-ask'\)/); }
  assert.match(await read('assets/review.js'), /We may show your review, first name and score on our website/);
  assert.match(await read('privacy.html'), /Reviews after a test/);
});
