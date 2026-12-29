// Reviews that students may write after a test (assets/review.js). They are private: only /admin.html shows them,
// and nothing here publishes one. No account, IP address or contact detail is stored, because most writers are under 18.
export const DAILY_LIMIT = 300; // for the whole site, so nobody can fill the free database
const TABLE = 'CREATE TABLE IF NOT EXISTS student_reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5), review TEXT NOT NULL, first_name TEXT NOT NULL, test_id TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, created_at INTEGER NOT NULL)';
const clean = value => (typeof value === 'string' ? value.normalize('NFC').replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, ' ').replace(/\s+/g, ' ').trim() : '');

export function reviewDetails(body, fail) {
  const rating = body.rating, review = clean(body.review), name = clean(body.name), testId = body.testId, { score, total } = body;
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) fail(400, 'Choose 1 to 5 stars.');
  if (review.length < 3) fail(400, 'Write a few words first.');
  if (review.length > 400) fail(400, 'Please keep the review under 400 letters.');
  if (name.length > 20) fail(400, 'Write only your first name.');
  if (/\d(?:[\s.-]?\d){6,}|@|https?:|www\./i.test(review + ' | ' + name)) fail(400, 'Please take out phone numbers, email, usernames and links.');
  if (typeof testId !== 'string' || !/^[a-z0-9-]{1,80}$/.test(testId) || !Number.isInteger(total) || total < 1 || total > 200 || !Number.isInteger(score) || score < 0 || score > total) fail(400, 'This test result could not be read. Please refresh the page.');
  return { rating, review, name, testId, score, total };
}
export async function saveReview(body, env, fail, now = Math.floor(Date.now() / 1000)) {
  const r = reviewDetails(body, fail);
  if (!env.DB) fail(503, 'Reviews cannot be saved right now. Please try later.');
  await env.DB.prepare(TABLE).run();
  const today = await env.DB.prepare('SELECT COUNT(*) AS n FROM student_reviews WHERE created_at > ?').bind(now - 86400).first();
  if (today.n >= DAILY_LIMIT) fail(429, 'We have many reviews today. Please try again tomorrow.');
  await env.DB.prepare('INSERT INTO student_reviews (rating, review, first_name, test_id, score, total, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)').bind(r.rating, r.review, r.name, r.testId, r.score, r.total, now).run();
  return { saved: true };
}
export async function listReviews(env, fail) {
  if (!env.DB) fail(503, 'The database is not connected.');
  await env.DB.prepare(TABLE).run();
  const { results = [] } = await env.DB.prepare('SELECT id, rating, review, first_name AS name, test_id AS testId, score, total, created_at AS createdAt FROM student_reviews ORDER BY id DESC LIMIT 300').all();
  return { reviews: results };
}
export async function deleteReview(body, env, fail) {
  if (!Number.isInteger(body.id) || body.id < 1) fail(400, 'Choose a review.');
  if (!env.DB) fail(503, 'The database is not connected.');
  await env.DB.prepare('DELETE FROM student_reviews WHERE id = ?').bind(body.id).run();
  return { deleted: true };
}
