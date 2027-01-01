import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const code = fs.readFileSync('assets/move.js', 'utf8');
const key = 'a'.repeat(64), pass = JSON.stringify({ orderId: 'order_A1', key });
function store(data = {}) { return { data, getItem: k => data[k] ?? null, setItem: (k, v) => { data[k] = v; } }; }
function open(address, local = store(), session = store()) {
  const u = new URL(address); let went = null, shown = null;
  vm.runInNewContext(code, { URLSearchParams, JSON, localStorage: local, sessionStorage: session, history: { replaceState: (a, b, to) => { shown = to; } },
    location: { host: u.host, pathname: u.pathname, search: u.search, hash: u.hash, replace: to => { went = to; } } });
  return { went, shown, local };
}
test('every old page goes to the same page, with its query and hash', () => {
  assert.equal(open('https://toppers-book.pages.dev/').went, 'https://topperscode.in/');
  assert.equal(open('https://toppers-book.pages.dev/view?f=a.pdf').went, 'https://topperscode.in/view?f=a.pdf');
  assert.equal(open('https://toppers-book.pages.dev/tests.html#t1').went, 'https://topperscode.in/tests.html#t1');
});
test('the main address, previews and the backup stay put', () => {
  for (const a of ['https://topperscode.in/pack', 'https://x.toppers-book.pages.dev/', 'https://toppers-book.pages.dev/?backup=1']) assert.equal(open(a).went, null);
  const session = store(); open('https://toppers-book.pages.dev/?backup=1', store(), session);
  assert.equal(open('https://toppers-book.pages.dev/pack', store(), session).went, null);
});
test("a buyer's pass and unfinished order move along, and the hash is put back", () => {
  const old = open('https://toppers-book.pages.dev/tests#t1', store({ 'tb-pack-pass': pass, 'tb-pack-order': JSON.stringify({ key }), 'tb-sst-pass': pass }));
  const now = open(old.went);
  assert.equal(now.local.data['tb-pack-pass'], pass); assert.equal(now.local.data['tb-sst-pass'], pass); assert.deepEqual(JSON.parse(now.local.data['tb-pack-order']), { key }); assert.equal(now.shown, '/tests#t1');
});
test('a pass already on the main address is kept, and a bad one is ignored', () => {
  const link = open('https://toppers-book.pages.dev/', store({ 'tb-pack-pass': pass })).went;
  const mine = JSON.stringify({ orderId: 'order_B2', key: 'b'.repeat(64) });
  assert.equal(open(link, store({ 'tb-pack-pass': mine })).local.data['tb-pack-pass'], mine);
  assert.deepEqual(open('https://topperscode.in/#tb-move&tb-pack-pass=<b>.x&hash=javascript:1').local.data, {});
});
test('every student page loads it before anything else', () => {
  for (const f of fs.readdirSync('.').filter(f => f.endsWith('.html') && !['admin.html', 'setup-gmail.html'].includes(f)))
    assert.match(fs.readFileSync(f, 'utf8'), /^[^]*?<script src="\/assets\/move\.js\?v=1"><\/script>/, f), assert.equal(fs.readFileSync(f, 'utf8').indexOf('<script'), fs.readFileSync(f, 'utf8').indexOf('<script src="/assets/move.js'), f);
});
