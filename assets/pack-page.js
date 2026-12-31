// /pack.html and /sst.html: the sale page for new visitors; downloads and chapters for buyers.
import { UNSURE, api, buy, choose, continueOrder, ownsMain, shareBoth, fileUrl, forgetPass, inApp, isAndroid, passFromHash, passLink, priceBox, savePass, savedPass, startedHere, tried, waitUntilPaid } from './pack.js?v=15';
import { setNow, showPrice } from './pack-offer.js';
import { chapters } from './pack-chapters.js?v=3';
import { start } from './viewer.js?v=3';
import { PLANS } from './pack-plans.js';
const $ = s => document.querySelector(s);
const NAMES = { maths: 'Maths', science: 'Science', sst: 'SST' };
const SST = document.body.dataset.pack === 'sst';
let plan = SST ? 'sst-pack' : '';
const payButtons = [...document.querySelectorAll('[data-pay]')];
const payHere = $('#pay-here');
const lock = on => [...payButtons, payHere].forEach(b => { b.disabled = on; });
const show = id => { for (const x of ['sale', 'paid', 'reader']) $('#' + x).hidden = x !== id; };

function showBuy(message = '') {
  show('sale'); $('#pack-note').textContent = message;
  if (location.hash === '#restore') { $('#restore').open = true; $('#restore').scrollIntoView(); }
  const draw = () => { if (SST) return pick(plan); for (const id of ['#price-box', '#price-end']) $(id).replaceChildren(priceBox()); showPrice(); }; draw();
  api('config' + (SST ? '?pack=' + plan : '')).then(c => { setNow(c.now); draw(); if (!c.open) { lock(true); $('#pack-note').textContent = 'The pack is coming soon. Please check again later.'; } }).catch(() => {});
}
// SST page: the student picks SST alone or both packs, and every price and button follows.
function pick(id) {
  plan = choose(id); const p = PLANS[plan], cost = '₹' + p.price();
  document.querySelectorAll('[name=plan]').forEach(i => { i.checked = i.value === plan; });
  for (const box of ['#price-box', '#price-end']) $(box).replaceChildren(priceBox(plan));
  document.querySelectorAll('[data-plan-price]').forEach(e => { const x = PLANS[e.dataset.planPrice], now = document.createElement('b'), cut = document.createElement('s'); now.textContent = '₹' + x.price(); cut.textContent = '₹' + x.regular; e.replaceChildren(...(x.price() < x.regular ? [cut, ' '] : []), now); });
  payButtons.forEach(b => { b.textContent = b.closest('#ps-bar') ? 'Buy now' : 'Buy now for ' + cost; });
  $('#bar-price').textContent = cost; $('#bar-name').textContent = plan === 'both-packs' ? 'Both packs' : 'SST PDF';
}
// The subjects a buyer does not have yet, offered only while they are on sale.
function offerMore(files) {
  const [id, text] = !files.includes('sst') ? ['sst-pack', 'SST is ready too: all four books, tricks, PYQs and map work.'] : !files.includes('maths') ? ['board-pack-30', 'Maths and Science are ready too, in the same style.'] : [];
  const p = PLANS[id]; if (!p || SST === (p.page === '/sst.html')) return;
  api('config?pack=' + id).then(c => { if (!c.open) return; const a = document.createElement('a'); a.href = p.page; a.className = 'ps-help'; a.textContent = `See it for ₹${c.amount / 100}`; $('#more-pack').replaceChildren(text + ' ', a); $('#more-pack').hidden = false; }).catch(() => {});
}
function showPaid(pass, paymentId, files = ['maths', 'science']) {
  show('paid'); $('#paid-title').textContent = 'Your pack is ready'; $('#paid-status').textContent = ''; $('#paid-body').hidden = false;
  document.querySelectorAll('[data-subject]').forEach(e => { e.hidden = !files.includes(e.dataset.subject); });
  for (const subject of files) {
    $('#dl-' + subject).href = fileUrl(pass, subject, true);
    $('#list-' + subject).replaceChildren(...chapters[subject].map(([name, page], i) => {
      const li = document.createElement('li'), b = document.createElement('button'), n = document.createElement('span');
      b.type = 'button'; n.textContent = i + 1; b.append(n, name); b.onclick = () => read(pass, subject, name, page); li.append(b); return li;
    }));
  }
  history.scrollRestoration = 'manual'; window.scrollTo({ top: 0, behavior: 'instant' }); // the download buttons first, not where Buy was pressed
  offerMore(files);
  if (paymentId) {
    const id = document.createElement('b'); id.textContent = paymentId;
    $('#pack-paid').replaceChildren('Payment ID: ', id, '. Save it to open the pack on another phone.'); $('#pack-paid').hidden = false;
  }
}
let loaded = '', turn = 0;
async function read(pass, subject, name, page) {
  const mine = ++turn, status = $('#viewer-status'); show('reader'); window.scrollTo({ top: 0, behavior: 'instant' });
  $('#viewer-title').textContent = NAMES[subject] + ': ' + name;
  if (loaded !== subject) {
    loaded = ''; $('#viewer-pages').replaceChildren(); status.hidden = false; status.textContent = 'Opening ' + NAMES[subject] + '…';
    let failed = false;
    await start(fileUrl(pass, subject), () => { failed = true; });
    if (mine !== turn) return;
    if (failed) { status.textContent = 'This PDF could not be opened here. Go back and use the Download button.'; return; }
    loaded = subject;
  }
  document.querySelector(`.viewer-page[data-page="${page}"]`)?.scrollIntoView({ behavior: 'instant' });
}
$('#reader-back').onclick = () => { turn += 1; show('paid'); window.scrollTo({ top: 0, behavior: 'instant' }); };

const offerHere = () => { payHere.hidden = false; };
const pay = here => buy({ here, stayed: offerHere, say: t => { $('#pack-note').textContent = t; if (t) $('#pack-note').scrollIntoView({ block: 'center' }); }, busy: lock });
payButtons.forEach(b => { b.onclick = () => pay(false); });
payHere.onclick = () => pay(true);
document.querySelectorAll('[name=plan]').forEach(i => { i.onchange = () => { $('#pack-note').textContent = ''; pick(i.value); }; });
// Android phones can no longer pay by typing a UPI ID.
payHere.textContent = isAndroid() ? 'Pay here with card or net banking' : 'Pay here with UPI ID, card or net banking';
if (inApp() && tried()) offerHere();
document.querySelectorAll('.inapp-tip').forEach(t => { t.hidden = !inApp(); });
document.querySelectorAll('a[href="#restore"]').forEach(a => a.addEventListener('click', () => { $('#restore').open = true; }));
const zoom = $('#ps-zoom');
document.querySelectorAll('.ps-shot').forEach(b => { b.onclick = () => { zoom.querySelector('img').src = b.dataset.full; zoom.showModal(); zoom.scrollTop = 0; }; });
zoom.onclick = e => { if (e.target.tagName !== 'IMG') zoom.close(); };
// The phone buy bar hides while a big buy button is already on screen.
const seen = new Set(), bar = $('#ps-bar');
const watch = new IntersectionObserver(list => { list.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); bar.classList.toggle('off', seen.size > 0); });
payButtons.filter(b => !bar.contains(b)).forEach(b => watch.observe(b));

$('#restore-form').onsubmit = async event => {
  event.preventDefault(); const f = new FormData(event.target), note = $('#restore-note'), button = event.target.querySelector('button');
  button.disabled = true; note.textContent = 'Checking…';
  try { const p = await api('restore', { paymentId: f.get('paymentId'), phone: f.get('phone') }); if (p.page && p.page !== (SST ? '/sst.html' : '/pack.html')) return location.assign(p.page + '#' + p.orderId + '.' + p.key); savePass(p); location.replace(passLink(p)); location.reload(); }
  catch (error) { note.textContent = error.message; button.disabled = false; }
};

// The pass can come from the link (just paid), this browser, or an order paid while the page was closed.
const linked = passFromHash(location.hash), query = new URLSearchParams(location.search), back = query.get('pay'), fromApp = query.has('buy') && !inApp();
// Someone who already has Maths + Science is only offered SST, never both packs.
if (SST && ownsMain()) $('#plan-both').remove();
else if (SST && PLANS[query.get('plan')]) pick(query.get('plan'));
let pass = linked || savedPass() || startedHere();
if (back || query.has('buy') || query.has('plan')) history.replaceState(null, '', location.pathname + location.hash);
const notPaid = back ? 'Payment was not completed. You can try again.' : '';
const payNow = () => { continueOrder(query.get('buy')); pay(false); };
if (!pass && query.get('buy')) { continueOrder(query.get('buy')); pass = startedHere(); }
if (!pass) { showBuy(notPaid); if (fromApp) payNow(); } // sent here by the Buy button inside Instagram
else {
  try {
    let now = await api('status', pass);
    // Just back from Razorpay: the bank can take a few seconds to confirm.
    if (now.status === 'pending' || (now.status === 'created' && (linked || (back && now.started)))) {
      show('paid'); $('#paid-body').hidden = true; $('#paid-title').textContent = 'Confirming your payment…'; $('#paid-status').textContent = 'Please keep this page open.';
      if (await waitUntilPaid(pass, linked ? 20 : 4)) now = await api('status', pass);
      else now = { status: 'unsure' };
    }
    // The pass stays in the address, so "Open in browser" from Instagram keeps the purchase.
    if (now.orderId) pass = { orderId: now.orderId, key: pass.key };
    if (now.status === 'paid') { savePass(pass); if (SST && now.files.includes('maths')) shareBoth(pass); history.replaceState(null, '', passLink(pass)); showPaid(pass, now.paymentId, now.files); }
    else if (now.status === 'unsure') showBuy(UNSURE);
    else { if (now.status === 'refunded') forgetPass(); showBuy(now.status === 'refunded' ? 'This purchase was refunded.' : notPaid); if (fromApp && (now.status === 'none' || (now.status === 'created' && !now.started))) payNow(); }
  } catch (error) {
    if (error.status === 403) { forgetPass(); showBuy(); }
    else { show('paid'); $('#paid-title').textContent = 'We could not check your purchase'; $('#paid-status').textContent = 'Check your internet and refresh this page.'; }
  }
}
