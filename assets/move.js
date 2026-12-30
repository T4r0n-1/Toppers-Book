// topperscode.in is the main address. A page opened on toppers-book.pages.dev goes to the same page there.
// It runs in the page, not on the server, on purpose: /api (Razorpay webhook, Gmail script) and the PDF files keep
// answering on pages.dev, and a ₹99 buyer's pass, which lives in this browser per address, is taken along.
// Add it as the first script of every student page. toppers-book.pages.dev/?backup=1 stays on the old address in that tab.
(() => {
  const OLD = 'toppers-book.pages.dev', MAIN = 'https://topperscode.in', MARK = '#tb-move&';
  const PASS = 'tb-pack-pass', ORDER = 'tb-pack-order', STAY = 'tb-stay';
  const KEY = /^[a-f0-9]{64}$/, ID = /^order_[A-Za-z0-9]+$/;
  const get = name => { try { const p = JSON.parse(localStorage.getItem(name)); return p && KEY.test(p.key) && (ID.test(p.orderId) || (name === ORDER && !p.orderId)) ? p : null; } catch { return null; } };
  if (location.host === OLD) {
    try { if (new URLSearchParams(location.search).has('backup')) sessionStorage.setItem(STAY, '1'); if (sessionStorage.getItem(STAY)) return; } catch { /* storage blocked */ }
    const pass = get(PASS), order = get(ORDER);
    let hash = location.hash;
    if (pass || order) {
      const carry = new URLSearchParams({ hash });
      if (pass) carry.set('pass', pass.orderId + '.' + pass.key);
      if (order) carry.set('order', (order.orderId || '') + '.' + order.key);
      hash = MARK + carry;
    }
    location.replace(MAIN + location.pathname + location.search + hash);
  } else if (location.hash.startsWith(MARK)) {
    const carry = new URLSearchParams(location.hash.slice(MARK.length));
    for (const [field, name] of [['pass', PASS], ['order', ORDER]]) {
      const [orderId, key] = (carry.get(field) || '').split('.');
      if (!KEY.test(key) || !(ID.test(orderId) || (name === ORDER && !orderId)) || get(name)) continue;
      try { localStorage.setItem(name, JSON.stringify(orderId ? { orderId, key } : { key })); } catch { /* private mode */ }
    }
    const hash = carry.get('hash') || '';
    history.replaceState(null, '', location.pathname + location.search + (hash.startsWith('#') ? hash : ''));
  }
})();
