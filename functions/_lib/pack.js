// ₹99 pack: pay with Razorpay without signing in, then read or download the PDF.
//
// The PDF is private: it lives in the BOOKS R2 bucket (uploaded from /admin.html),
// never in this public repository. /api/pack/file sends it only for an order that
// Razorpay says is captured. Each order has a random access key that only the
// buyer's browser receives; order id + key is the "pass" kept on their phone.
import { MAIN, PLANS } from '../../assets/pack-plans.js';

export const FILES = Object.freeze({
  maths: { object: 'packs/revision-99-maths.pdf', filename: 'Toppers-Code-Class-10-Maths.pdf' },
  science: { object: 'packs/revision-99-science.pdf', filename: 'Toppers-Code-Class-10-Science.pdf' },
  sst: { object: 'packs/revision-99-sst.pdf', filename: 'Toppers-Code-Class-10-SST.pdf' }
});
// A plan is what one payment buys (assets/pack-plans.js). No plan named = the Maths + Science pack.
const planOf = id => Object.hasOwn(PLANS, id || '') ? PLANS[id] : null;
function chosen(id, tools) { const pack = id || MAIN; if (!planOf(pack)) tools.fail(400, 'Choose a pack.'); return pack; }
// Paise. The browser never decides the price. An order keeps the price it was made with.
export const packAmount = (id = MAIN) => PLANS[id].price(Date.now()) * 100;
export const MAX_PACK_BYTES = 50 * 1024 * 1024;
const ORDER = /^order_[A-Za-z0-9]+$/, PAYMENT = /^pay_[A-Za-z0-9]+$/, KEY = /^[a-f0-9]{64}$/;

// Live keys only: with test keys anyone could "pay" with a test card and get the PDF.
export const packConfigured = env => !!env.DB && !!env.BOOKS && /^rzp_live_/.test(env.RAZORPAY_KEY_ID || '') && !!env.RAZORPAY_KEY_SECRET;

// Own table, created on first use: the older orders table only allows the book's prices.
async function table(env) {
  await env.DB.prepare("CREATE TABLE IF NOT EXISTS pack_orders (id TEXT PRIMARY KEY, pack_id TEXT NOT NULL, amount INTEGER NOT NULL, access_key TEXT NOT NULL, status TEXT NOT NULL CHECK (status IN ('created','paid','refunded')), created_at INTEGER NOT NULL, paid_at INTEGER, payment_id TEXT UNIQUE)").run();
  return env.DB;
}
const find = async (env, id) => (await table(env)).prepare('SELECT * FROM pack_orders WHERE id = ?').bind(id).first();
// Buy inside Instagram hands over to the phone's browser before an order exists, so both sides share a key made
// in the page. Whichever side orders first uses it, and the other side finds that same order: nobody pays twice.
async function findByKey(env, key) {
  const store = await table(env);
  await store.prepare('CREATE INDEX IF NOT EXISTS pack_orders_key ON pack_orders (access_key)').run();
  return store.prepare("SELECT * FROM pack_orders WHERE access_key = ? ORDER BY status = 'paid' DESC, created_at LIMIT 1").bind(key).first();
}
const randomKey = () => [...crypto.getRandomValues(new Uint8Array(32))].map(b => b.toString(16).padStart(2, '0')).join('');
// On sale only when every PDF of that plan is uploaded.
const ready = async (env, pack) => (await Promise.all(PLANS[pack].files.map(f => env.BOOKS.head(FILES[f].object)))).every(Boolean);
const fileFor = subject => Object.hasOwn(FILES, subject || '') ? FILES[subject] : null;
const bought = order => ({ pack: order.pack_id, files: PLANS[order.pack_id].files });
const digits = value => String(value || '').replace(/\D/g, '').slice(-10);

async function markPaid(env, order, payment, tools) {
  tools.validatePayment(payment, order);
  await env.DB.prepare("UPDATE pack_orders SET status = 'paid', payment_id = ?, paid_at = COALESCE(paid_at, ?) WHERE id = ? AND status != 'refunded'").bind(payment.id, Math.floor(Date.now() / 1000), order.id).run();
}

async function ownOrder(env, orderId, key, tools) {
  if (!ORDER.test(orderId || '') || !KEY.test(key || '')) tools.fail(403, 'Buy the pack to open this PDF.');
  const order = await find(env, orderId);
  if (!order || !planOf(order.pack_id) || order.access_key !== key) tools.fail(403, 'Buy the pack to open this PDF.');
  return order;
}

// Asks Razorpay directly, so a payment counts even if the browser closed in the UPI app.
async function refresh(env, order, tools) {
  if (order.status !== 'created') return { status: order.status, paymentId: order.payment_id };
  const list = await tools.gateway(env, 'orders/' + encodeURIComponent(order.id) + '/payments');
  const items = Array.isArray(list.items) ? list.items : [];
  const captured = items.find(p => p.status === 'captured' && p.order_id === order.id);
  if (captured) { await markPaid(env, order, captured, tools); return { status: 'paid', paymentId: captured.id }; }
  // authorized = money taken, capture on its way. Merely started attempts may be retried on the same order,
  // which Razorpay lets succeed only once.
  return items.some(p => p.status === 'authorized') ? { status: 'pending' } : { status: 'created', started: items.some(p => p.status === 'created') };
}

async function config(env, url, tools) {
  const pack = chosen(url.searchParams.get('pack'), tools);
  return tools.json({ open: packConfigured(env) && await ready(env, pack), title: PLANS[pack].title, amount: packAmount(pack), now: Date.now() });
}

async function createOrder(env, body, tools) {
  const pack = chosen(body.pack, tools), amount = packAmount(pack);
  if (!packConfigured(env)) tools.fail(503, 'Payment is not open yet. Please try again soon.');
  if (!await ready(env, pack)) tools.fail(503, 'The pack is not ready yet. Please try again soon.');
  // Pressing Buy again reuses the unpaid order, and never charges someone who already paid.
  let key = '';
  if (KEY.test(body.key || '')) {
    const old = body.orderId ? ORDER.test(body.orderId) && await find(env, body.orderId) : await findByKey(env, body.key);
    if (!old && !body.orderId) key = body.key;
    if (old && planOf(old.pack_id) && old.access_key === body.key && old.status !== 'refunded') {
      const now = await refresh(env, old, tools);
      if (now.status === 'paid') return tools.json({ paid: true, orderId: old.id, key: old.access_key });
      if (now.status === 'pending') tools.fail(409, 'Your last payment is still being confirmed. Please wait a minute and do not pay again.');
      if (old.pack_id === pack && old.amount === amount) return tools.json({ orderId: old.id, key: old.access_key, keyId: env.RAZORPAY_KEY_ID, amount: old.amount });
    }
  }
  const store = await table(env);
  const order = await tools.gateway(env, 'orders', { method: 'POST', body: JSON.stringify({ amount, currency: 'INR', receipt: 'pk_' + crypto.randomUUID().replace(/-/g, ''), notes: { pack_id: pack } }) });
  if (!ORDER.test(order.id || '') || order.amount !== amount || order.currency !== 'INR') tools.fail(502, 'The payment could not be started. Please try again.');
  key ||= randomKey();
  await store.prepare("INSERT INTO pack_orders (id, pack_id, amount, access_key, status, created_at) VALUES (?, ?, ?, ?, 'created', ?)").bind(order.id, pack, amount, key, Math.floor(Date.now() / 1000)).run();
  return tools.json({ orderId: order.id, key, keyId: env.RAZORPAY_KEY_ID, amount });
}

// New phone or cleared browser: payment ID (from Razorpay's SMS/email) + the mobile number used to pay.
async function restore(env, body, tools) {
  const paymentId = String(body.paymentId || '').trim(), phone = digits(body.phone);
  if (!PAYMENT.test(paymentId) || phone.length !== 10) tools.fail(400, 'Enter the payment ID (it starts with pay_) and the 10-digit mobile number used to pay.');
  const missing = 'No pack purchase matches these details. Check the payment ID and mobile number.';
  let payment;
  try { payment = await tools.gateway(env, 'payments/' + encodeURIComponent(paymentId)); } catch { tools.fail(404, missing); }
  const order = ORDER.test(payment.order_id || '') ? await find(env, payment.order_id) : null;
  if (!order || !planOf(order.pack_id) || digits(payment.contact) !== phone) tools.fail(404, missing);
  if (order.status === 'refunded') tools.fail(403, 'This purchase was refunded.');
  await markPaid(env, order, payment, tools);
  return tools.json({ paid: true, orderId: order.id, key: order.access_key, page: PLANS[order.pack_id].page });
}

async function file(env, url, tools) {
  if (!env.DB || !env.BOOKS) tools.fail(503, 'The PDF is temporarily unavailable.');
  const item = fileFor(url.searchParams.get('subject')); if (!item) tools.fail(404, 'PDF not found.');
  const order = await ownOrder(env, url.searchParams.get('order'), url.searchParams.get('key'), tools);
  if (order.status !== 'paid') tools.fail(403, order.status === 'refunded' ? 'This purchase was refunded.' : 'Buy the pack to open this PDF.');
  if (!PLANS[order.pack_id].files.includes(url.searchParams.get('subject'))) tools.fail(403, 'This PDF is not in the pack you bought.');
  const object = await env.BOOKS.get(item.object);
  if (!object) tools.fail(503, 'The PDF is temporarily unavailable. Please contact support.');
  return new Response(object.body, { headers: {
    'Content-Type': 'application/pdf', 'Content-Length': String(object.size),
    'Content-Disposition': `${url.searchParams.has('download') ? 'attachment' : 'inline'}; filename="${item.filename}"`,
    'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'Referrer-Policy': 'no-referrer', 'X-Robots-Tag': 'noindex'
  } });
}

// Razorpay's own payment page sends the buyer back here with a form POST (callback_url), so this one
// request comes from Razorpay's origin. Only a signature made with our key secret gets the pass.
async function back(request, env, url, tools) {
  const go = (to, page = url.searchParams.get('from') === 'sst' ? '/sst.html' : '/pack.html') => new Response(null, { status: 303, headers: { Location: url.origin + page + to, 'Cache-Control': 'no-store', 'Referrer-Policy': 'no-referrer' } });
  let form; try { form = await request.formData(); } catch { return go('?pay=failed'); }
  const orderId = String(form.get('razorpay_order_id') || ''), paymentId = String(form.get('razorpay_payment_id') || '');
  if (!packConfigured(env) || !ORDER.test(orderId) || !PAYMENT.test(paymentId)
    || !await tools.checkSignature(env.RAZORPAY_KEY_SECRET, orderId + '|' + paymentId, String(form.get('razorpay_signature') || ''))) return go('?pay=failed');
  const order = await find(env, orderId);
  if (!order || !planOf(order.pack_id)) return go('?pay=failed');
  // The PDFs stay locked until the page's own status check sees the payment captured.
  return go('#' + order.id + '.' + order.access_key, PLANS[order.pack_id].page);
}

export async function packApi(request, env, path, tools) {
  const url = new URL(request.url), action = path[1], method = request.method;
  if (path.length !== 2 || !['config', 'order', 'status', 'restore', 'file', 'return'].includes(action)) tools.fail(404, 'Endpoint not found.');
  if (method !== (['config', 'file'].includes(action) ? 'GET' : 'POST')) tools.fail(405, 'Method not allowed.');
  if (action === 'config') return config(env, url, tools);
  if (action === 'file') return file(env, url, tools);
  if (action === 'return') return back(request, env, url, tools);
  if (request.headers.get('Origin') !== url.origin) tools.fail(403, 'Open checkout from the Toppers Books website.');
  if (!packConfigured(env)) tools.fail(503, 'Payment is not open yet. Please try again soon.');
  const body = await tools.bodyJson(request);
  if (action === 'order') return createOrder(env, body, tools);
  if (action === 'restore') return restore(env, body, tools);
  if (!body.orderId && KEY.test(body.key || '')) {
    const order = await findByKey(env, body.key);
    return tools.json(order && planOf(order.pack_id) ? { orderId: order.id, ...bought(order), ...await refresh(env, order, tools) } : { status: 'none' });
  }
  const order = await ownOrder(env, body.orderId, body.key, tools);
  return tools.json({ ...bought(order), ...await refresh(env, order, tools) });
}

// Called by the shared Razorpay webhook when the order is not a book order.
export async function packCaptured(env, orderId, paymentId, tools) {
  if (!ORDER.test(orderId || '')) return;
  const order = await find(env, orderId);
  if (order && order.status !== 'refunded') await markPaid(env, order, await tools.gateway(env, 'payments/' + encodeURIComponent(paymentId)), tools);
}
export async function packRefunded(env, payment) {
  const store = await table(env);
  await store.prepare("UPDATE pack_orders SET status = 'refunded' WHERE id = ?").bind(payment.order_id || '').run();
}

// Owner upload from /admin.html. Replaces the old file; buyers get the new one at the same link.
export async function uploadPack(request, env, fail) {
  if (!env.BOOKS) fail(503, 'Private storage is not connected: add the BOOKS R2 binding in Cloudflare Pages settings.');
  const item = fileFor(new URL(request.url).searchParams.get('subject')); if (!item) fail(400, 'Choose Maths, Science or SST.');
  const tooBig = 'The PDF is over 50 MB. Compress it first and try again.';
  if (Number(request.headers.get('Content-Length')) > MAX_PACK_BYTES) fail(413, tooBig);
  const bytes = new Uint8Array(await request.arrayBuffer());
  if (bytes.length > MAX_PACK_BYTES) fail(413, tooBig);
  if (new TextDecoder().decode(bytes.subarray(0, 5)) !== '%PDF-') fail(400, 'That file is not a PDF.');
  await env.BOOKS.put(item.object, bytes, { httpMetadata: { contentType: 'application/pdf' } });
  return { ok: true, size: bytes.length };
}
export async function packStatus(env) {
  const size = async f => env.BOOKS ? (await env.BOOKS.head(f.object))?.size || 0 : 0;
  return { storage: !!env.BOOKS, database: !!env.DB, payments: /^rzp_live_/.test(env.RAZORPAY_KEY_ID || '') && !!env.RAZORPAY_KEY_SECRET, maths: await size(FILES.maths), science: await size(FILES.science), sst: await size(FILES.sst) };
}
