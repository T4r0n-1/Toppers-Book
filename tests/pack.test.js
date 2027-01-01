import test, { before, after, mock } from 'node:test';
import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { onRequest } from '../functions/api/[[path]].js';
import { browserLink, checkoutFields, choose, inApp, isAndroid, passFromHash } from '../assets/pack.js';
import { OFFER, endsAt, offerOn, price, timeLeft } from '../assets/pack-offer.js';

const realFetch = globalThis.fetch;
let payments, orders, made;
// These tests run during the offer, whatever today's date is.
before(() => mock.timers.enable({ apis: ['Date'], now: endsAt - 2 * 864e5 }));
after(() => mock.timers.reset());
before(() => { globalThis.fetch = async (url, options = {}) => {
  const path = String(url).replace('https://api.razorpay.com/v1/', '');
  if (path === 'orders') { const o = JSON.parse(options.body); made += 1; const id = 'order_T' + made; orders.set(id, o); return Response.json({ id, ...o }); }
  let m = path.match(/^orders\/(\w+)\/payments$/); if (m) { const items = [...payments.values()].filter(p => p.order_id === m[1]); return Response.json({ count: items.length, items }); }
  m = path.match(/^payments\/(\w+)$/); if (m) return payments.has(m[1]) ? Response.json(payments.get(m[1])) : new Response('{}', { status: 400 });
  throw new Error('Unexpected request ' + url);
}; });
after(() => { globalThis.fetch = realFetch; });

function setup({ uploaded = true, ...extra } = {}) {
  payments = new Map(); orders = new Map(); made = 0;
  const sql = new DatabaseSync(':memory:'); sql.exec(readFileSync(new URL('../schema.sql', import.meta.url), 'utf8'));
  const DB = { prepare: q => ({ args: [], bind(...a) { this.args = a; return this; }, async first() { return sql.prepare(q).get(...this.args) ?? null; }, async run() { return sql.prepare(q).run(...this.args); } }), async batch(list) { for (const s of list) await s.run(); } };
  const files = new Map([['maths', '%PDF-1.7 paid'], ['science', '%PDF-1.7 science'], ['sst', '%PDF-1.7 sst']].filter(([s]) => uploaded === true || uploaded === s).map(([s, v]) => [`packs/revision-99-${s}.pdf`, v]));
  const BOOKS = { head: async k => files.has(k) ? { size: files.get(k).length } : null, get: async k => files.has(k) ? { size: files.get(k).length, body: files.get(k) } : null, put: async (k, v) => { files.set(k, v); } };
  return { DB, BOOKS, RAZORPAY_KEY_ID: 'rzp_live_x', RAZORPAY_KEY_SECRET: 's', RAZORPAY_WEBHOOK_SECRET: 'w', ...extra };
}
const call = (env, path, body, headers = {}) => onRequest({ env, request: new Request('https://store.test/api/' + path, body === undefined ? { headers } : { method: 'POST', headers: { Origin: 'https://store.test', ...headers }, body: typeof body === 'string' ? body : JSON.stringify(body) }) });
const data = async r => (await r).json();
const pay = (order, over = {}) => { const p = { id: 'pay_' + order.orderId.slice(6), order_id: order.orderId, status: 'captured', captured: true, amount: 9900, currency: 'INR', amount_refunded: 0, contact: '+918384871987', ...over }; payments.set(p.id, p); return p; };
const open = (env, o, extra = '') => call(env, `pack/file?subject=maths&order=${o.orderId}&key=${o.key}${extra}`);

test('the pack is closed until live keys and the uploaded PDF are both there', async () => {
  assert.equal((await data(call(setup(), 'pack/config'))).open, true);
  for (const env of [setup({ uploaded: false }), setup({ uploaded: 'maths' }), setup({ RAZORPAY_KEY_ID: 'rzp_test_x' }), setup({ DB: null }), setup({ BOOKS: null })]) {
    assert.equal((await data(call(env, 'pack/config'))).open, false);
    assert.equal((await call(env, 'pack/order', {})).status, 503); assert.equal(made, 0);
  }
});
test('the price is ₹99 from the server and the PDF stays locked until Razorpay captures it', async () => {
  const env = setup(), o = await data(call(env, 'pack/order', { amount: 1 }));
  assert.equal(o.amount, 9900); assert.equal(orders.get(o.orderId).amount, 9900); assert.ok(passFromHash(`#${o.orderId}.${o.key}`));
  assert.equal((await open(env, o)).status, 403);
  assert.equal((await call(env, 'pack/file?subject=maths')).status, 403);
  for (const bad of [{ status: 'failed', captured: false }, { status: 'authorized', captured: false }]) { pay(o, bad); assert.notEqual((await data(call(env, 'pack/status', o))).status, 'paid'); assert.equal((await open(env, o)).status, 403); }
  pay(o, { amount: 100 }); assert.equal((await call(env, 'pack/status', o)).status, 409); assert.equal((await open(env, o)).status, 403);
  pay(o); assert.equal((await data(call(env, 'pack/status', o))).status, 'paid');
  const file = await open(env, o); assert.equal(file.status, 200); assert.equal(await file.text(), '%PDF-1.7 paid');
  assert.match(file.headers.get('Cache-Control'), /no-store/); assert.match(file.headers.get('Content-Disposition'), /^inline/);
  assert.match((await open(env, o, '&download=1')).headers.get('Content-Disposition'), /^attachment/);
  assert.equal((await open(env, { ...o, key: 'a'.repeat(64) })).status, 403);
  const science = await call(env, `pack/file?subject=science&order=${o.orderId}&key=${o.key}`);
  assert.equal(await science.text(), '%PDF-1.7 science'); assert.match(science.headers.get('Content-Disposition'), /Science\.pdf/);
  assert.equal((await call(env, `pack/file?subject=toString&order=${o.orderId}&key=${o.key}`)).status, 404);
});
test('buying again reuses the unpaid order and never charges a buyer twice', async () => {
  const env = setup(), o = await data(call(env, 'pack/order', {}));
  assert.equal((await data(call(env, 'pack/order', o))).orderId, o.orderId); assert.equal(made, 1);
  pay(o, { status: 'authorized', captured: false }); assert.equal((await call(env, 'pack/order', o)).status, 409);
  pay(o); assert.equal((await data(call(env, 'pack/order', o))).paid, true); assert.equal(made, 1);
  assert.notEqual((await data(call(env, 'pack/order', { ...o, key: 'b'.repeat(64) }))).orderId, o.orderId);
});
test('restore needs both the payment ID and the mobile number used to pay', async () => {
  const env = setup(), o = await data(call(env, 'pack/order', {})), p = pay(o);
  assert.equal((await call(env, 'pack/restore', { paymentId: p.id, phone: '9999999999' })).status, 404);
  assert.equal((await call(env, 'pack/restore', { paymentId: 'pay_nope', phone: '8384871987' })).status, 404);
  assert.equal((await data(call(env, 'pack/restore', { paymentId: ' ' + p.id, phone: '83848 71987' }))).key, o.key);
  payments.set('pay_book', { ...p, id: 'pay_book', order_id: 'order_book' });
  assert.equal((await call(env, 'pack/restore', { paymentId: 'pay_book', phone: '8384871987' })).status, 404);
});
test('webhook unlocks a paid pack and a full refund locks it again', async () => {
  const env = setup(), o = await data(call(env, 'pack/order', {})), p = pay(o);
  const hook = (event, payload) => { const raw = JSON.stringify({ event, payload }); return call(env, 'webhook', raw, { 'X-Razorpay-Signature': createHmac('sha256', 'w').update(raw).digest('hex') }); };
  assert.equal((await hook('payment.captured', { payment: { entity: p } })).status, 200); assert.equal((await open(env, o)).status, 200);
  p.amount_refunded = 9900; assert.equal((await hook('refund.processed', { refund: { entity: { payment_id: p.id } } })).status, 200);
  assert.equal((await open(env, o)).status, 403); assert.equal((await data(call(env, 'pack/status', o))).status, 'refunded');
});
test('other sites cannot start orders, and only the owner can upload the paid PDF', async () => {
  const env = setup();
  assert.equal((await call(env, 'pack/order', {}, { Origin: 'https://evil.test' })).status, 403);
  assert.equal((await call(env, 'admin/pack', '%PDF-x')).status, 401);
});
test('Razorpay sends the buyer back with the pass only when its signature is right', async () => {
  const env = setup(), o = await data(call(env, 'pack/order', {}));
  const back = (fields, at = env) => onRequest({ env: at, request: new Request('https://store.test/api/pack/return', { method: 'POST', headers: { Origin: 'https://api.razorpay.com' }, body: new URLSearchParams(fields) }) });
  const signed = (id, secret = 's') => ({ razorpay_order_id: id, razorpay_payment_id: 'pay_1', razorpay_signature: createHmac('sha256', secret).update(id + '|pay_1').digest('hex') });
  const ok = await back(signed(o.orderId)); assert.equal(ok.status, 303);
  assert.equal(ok.headers.get('Location'), `https://store.test/pack.html#${o.orderId}.${o.key}`);
  assert.equal((await open(env, o)).status, 403, 'still locked until the payment is captured');
  for (const bad of [signed(o.orderId, 'wrong'), signed('order_unknown'), { ...signed(o.orderId), razorpay_signature: '' }, { 'error[code]': 'BAD_REQUEST_ERROR' }]) assert.equal((await back(bad)).headers.get('Location'), 'https://store.test/pack.html?pay=failed');
  assert.equal((await back(signed(o.orderId, ''), { ...env, RAZORPAY_KEY_SECRET: '' })).headers.get('Location'), 'https://store.test/pack.html?pay=failed');
});
test('checkout opens as a full Razorpay page that the site policy allows', () => {
  const f = checkoutFields({ keyId: 'rzp_live_x', orderId: 'order_1', amount: 9900 }, 'https://store.test');
  assert.equal(f.callback_url, 'https://store.test/api/pack/return'); assert.equal(f.cancel_url, 'https://store.test/pack.html?pay=cancelled');
  assert.match(readFileSync(new URL('../_headers', import.meta.url), 'utf8'), /form-action 'self' https:\/\/api\.razorpay\.com/);
});
test('the offer ends at midnight in India and the server then charges the regular price', async () => {
  assert.equal(new Date(endsAt).toISOString(), new Date(Date.parse(OFFER.till + 'T18:30:00Z')).toISOString());
  assert.equal(offerOn(endsAt - 1), true); assert.equal(offerOn(endsAt), false);
  assert.equal(price(endsAt - 1), 99); assert.equal(price(endsAt), 299);
  assert.deepEqual(timeLeft(endsAt - 90061e3).map(([n]) => n), [1, 1, 1, 1]); assert.deepEqual(timeLeft(endsAt + 5e3).map(([n]) => n), [0, 0, 0, 0]);
  const env = setup(), early = await data(call(env, 'pack/order', {})); assert.equal(early.amount, 9900);
  mock.timers.setTime(endsAt);
  try {
    assert.equal((await data(call(env, 'pack/config'))).amount, 29900);
    const late = await data(call(env, 'pack/order', early)); assert.notEqual(late.orderId, early.orderId); assert.equal(late.amount, 29900); assert.equal(orders.get(late.orderId).amount, 29900);
    assert.equal((await data(call(env, 'pack/order', { pack: 'sst-pack' }))).amount, 29900); assert.equal((await data(call(env, 'pack/order', { pack: 'both-packs' }))).amount, 59800);
    pay(late); assert.equal((await call(env, 'pack/status', late)).status, 409); // ₹99 does not open a ₹299 order
    pay(early); assert.equal((await data(call(env, 'pack/status', early))).status, 'paid'); // Razorpay page opened during the offer
  } finally { mock.timers.setTime(endsAt - 2 * 864e5); }
});
test('in-app browsers are told apart from normal ones, and Android gets a link to the phone browser', () => {
  const chrome = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36';
  const insta = 'Mozilla/5.0 (Linux; Android 14; Pixel 7 Build/UQ1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0 Mobile Safari/537.36 Instagram 350.0.0.0 Android';
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) ';
  assert.equal(inApp(chrome), false); assert.equal(inApp(iphone + 'Version/18.0 Mobile/15E148 Safari/604.1'), false); assert.equal(inApp('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/130.0.0.0 Safari/537.36'), false);
  assert.equal(inApp(insta), true); assert.equal(isAndroid(insta), true);
  assert.equal(inApp(iphone + 'Mobile/15E148 Instagram 350.0.0.0'), true); assert.equal(isAndroid(iphone + 'Instagram'), false);
  const k = 'a'.repeat(64), ig = iphone + 'Mobile/15E148 Instagram 350.0.0.0';
  assert.match(browserLink('store.test', k, insta), /^intent:\/\/store\.test\/pack\.html\?buy=a{64}#Intent;.*scheme=https;end$/);
  assert.equal(browserLink('store.test', k, ig), 'instagram://extbrowser/?url=' + encodeURIComponent('https://store.test/pack.html?buy=' + k));
  assert.match(browserLink('store.test', k, iphone + 'Barcelona 300.0'), /^barcelona:/); assert.equal(browserLink('store.test', k, iphone + 'Snapchat'), '');
});
test('Instagram and the phone browser share one order, so the second one never charges again', async () => {
  const env = setup(), key = 'b'.repeat(64);
  assert.deepEqual(await data(call(env, 'pack/status', { key })), { status: 'none' }); assert.equal(made, 0);
  const o = await data(call(env, 'pack/order', { key })); assert.equal(o.key, key);
  assert.equal((await data(call(env, 'pack/order', { key }))).orderId, o.orderId); assert.equal(made, 1);
  assert.equal((await data(call(env, 'pack/status', { key }))).status, 'created');
  const p = pay(o); assert.deepEqual(await data(call(env, 'pack/status', { key })), { orderId: o.orderId, pack: 'board-pack-30', files: ['maths', 'science'], status: 'paid', paymentId: p.id });
  assert.deepEqual(await data(call(env, 'pack/order', { key })), { paid: true, orderId: o.orderId, key }); assert.equal(made, 1);
  assert.equal((await call(env, 'pack/status', { key: 'short' })).status, 403);
  // Paid on Razorpay's full page or in its window: "Already paid?" needs only the payment ID and mobile number.
  assert.equal((await data(call(env, 'pack/restore', { paymentId: p.id, phone: '8384871987' }))).key, key);
});

const pdf = (env, o, subject) => call(env, `pack/file?subject=${subject}&order=${o.orderId}&key=${o.key}`);
test('SST costs 99, both packs 189, and each payment opens only its own PDFs', async () => {
  const env = setup(), buy = pack => data(call(env, 'pack/order', { pack, amount: 1 }));
  const main = await data(call(env, 'pack/order', {})), sst = await buy('sst-pack'), all = await buy('both-packs');
  assert.deepEqual([main.amount, sst.amount, all.amount], [9900, 9900, 18900]);
  for (const o of [main, sst, all]) assert.equal((await pdf(env, o, 'sst')).status, 403, 'locked before payment');
  pay(main); pay(sst); pay(all, { amount: 18900 });
  assert.deepEqual((await data(call(env, 'pack/status', sst))).files, ['sst']); assert.deepEqual((await data(call(env, 'pack/status', all))).files, ['maths', 'science', 'sst']); await call(env, 'pack/status', main);
  const got = async o => (await Promise.all(['maths', 'science', 'sst'].map(s => pdf(env, o, s)))).map(r => r.status);
  assert.deepEqual(await got(main), [200, 200, 403]); assert.deepEqual(await got(sst), [403, 403, 200]); assert.deepEqual(await got(all), [200, 200, 200]);
  assert.equal((await call(env, 'pack/order', { pack: 'free' })).status, 400); assert.equal((await call(env, 'pack/config?pack=toString')).status, 400);
});
test('paying the SST price never opens both packs, and changing the plan makes a new order', async () => {
  const env = setup(), sst = await data(call(env, 'pack/order', { pack: 'sst-pack' })), all = await data(call(env, 'pack/order', { ...sst, pack: 'both-packs' }));
  assert.notEqual(all.orderId, sst.orderId); assert.equal(all.amount, 18900);
  pay(all, { amount: 9900 }); assert.equal((await call(env, 'pack/status', all)).status, 409); assert.equal((await pdf(env, all, 'maths')).status, 403);
  pay(sst); assert.equal((await data(call(env, 'pack/order', { ...sst, pack: 'both-packs' }))).paid, true, 'a paid order is opened, not charged again');
});
test('SST stays closed until its PDF is uploaded, and the Maths + Science sale does not wait for it', async () => {
  const env = setup(); env.BOOKS = { ...env.BOOKS, head: async k => /sst/.test(k) ? null : { size: 1 } };
  assert.equal((await data(call(env, 'pack/config'))).open, true);
  for (const pack of ['sst-pack', 'both-packs']) { assert.equal((await data(call(env, 'pack/config?pack=' + pack))).open, false); assert.equal((await call(env, 'pack/order', { pack })).status, 503); }
});
test('Razorpay and "Already paid?" send an SST buyer to the SST page', async () => {
  const env = setup(), o = await data(call(env, 'pack/order', { pack: 'sst-pack' })), p = pay(o);
  const body = new URLSearchParams({ razorpay_order_id: o.orderId, razorpay_payment_id: 'pay_1', razorpay_signature: createHmac('sha256', 's').update(o.orderId + '|pay_1').digest('hex') });
  const back = await onRequest({ env, request: new Request('https://store.test/api/pack/return', { method: 'POST', headers: { Origin: 'https://api.razorpay.com' }, body }) });
  assert.equal(back.headers.get('Location'), `https://store.test/sst.html#${o.orderId}.${o.key}`);
  assert.equal((await data(call(env, 'pack/restore', { paymentId: p.id, phone: '8384871987' }))).page, '/sst.html');
});
test('home shows both packs side by side, each opening its own buy page, and both buy pages offer both packs', () => {
  const html = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), home = html('index.html');
  for (const link of ['duo-ms" href="/pack.html"', 'duo-sst" href="/sst.html"', 'duo-both" href="/pack.html?plan=both-packs"']) assert.ok(html('packs.html').includes(link), 'the Revision Pack tab shows ' + link);
  assert.match(home, /class="duo-card duo-ms" href="\/pack\.html"/); assert.match(home, /class="duo-card duo-sst" href="\/sst\.html"/); assert.match(home, /class="duo-both" href="\/pack\.html\?plan=both-packs"/);
  assert.ok(home.indexOf('id="pack-slides"') > home.indexOf('class="duo-stage"'), 'the slider is below the two packs');
  for (const f of ['pack.html', 'sst.html']) assert.match(html(f), /name="plan" value="both-packs"/);
});
test('both packs chosen on the Maths + Science page stay chosen in the phone browser and after a cancelled payment', () => {
  const ig = 'Mozilla/5.0 (iPhone) Instagram 350.0', k = 'a'.repeat(64);
  try {
    assert.equal(choose('both-packs'), 'both-packs'); assert.equal(choose('sst-pack'), 'both-packs', 'SST alone is sold only on its own page');
    assert.equal(browserLink('store.test', k, ig), 'instagram://extbrowser/?url=' + encodeURIComponent(`https://store.test/pack.html?buy=${k}&plan=both-packs`));
    assert.equal(checkoutFields({ keyId: 'x', orderId: 'order_1', amount: 18900 }, 'https://store.test').cancel_url, 'https://store.test/pack.html?pay=cancelled&plan=both-packs');
  } finally { choose('board-pack-30'); }
});
test('the pop-up, the PDF banner and the small card show both packs and open the page with both and its countdown', () => {
  const html = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8');
  const js = html('assets/pack.js'), part = (from, to) => js.slice(js.indexOf(from), js.indexOf(to));
  const popup = part('function popup()', 'function banner()'), banner = part('function banner()', 'export function cardOnly'), card = part('function movingCard()', 'function popup()');
  assert.match(js, /BOTH_PAGE = '\/packs\.html'/);
  for (const p of [popup, banner]) { assert.match(p, /MAIN/); assert.match(p, /'sst-pack'/); assert.match(p, /offerOn\(\) \?/); assert.match(p, /priceBox\('both-packs'/); assert.match(p, /BOTH_PAGE/); }
  assert.match(card, /pill\.href = BOTH_PAGE/);
  assert.match(html('packs.html'), /id="offer-timer"/);
});
