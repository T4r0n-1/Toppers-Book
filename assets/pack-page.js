// /pack.html: the buy card for new visitors, the full PDF for buyers.
import { api, buy, fileUrl, forgetPass, passFromHash, passLink, savePass, savedPass, unpaidOrder } from './pack.js?v=1';
import { start } from './viewer.js?v=2';
const $ = s => document.querySelector(s);

function showBuy(message = '') {
  $('#viewer-status').hidden = true; $('#pack-buy').hidden = false; $('#pack-note').textContent = message;
  if (location.hash === '#restore') { $('#restore').open = true; $('#restore').scrollIntoView(); }
  api('config').then(c => { if (!c.open) { $('#pack-pay').disabled = true; $('#pack-note').textContent = 'The pack is coming soon. Please check again later.'; } }).catch(() => {});
}
async function showPdf(pass, paymentId) {
  $('#pack-buy').hidden = true; $('#viewer-status').hidden = false; $('#viewer-status').textContent = 'Opening your PDF…';
  $('#viewer-download').href = fileUrl(pass, true); $('#viewer-actions').hidden = false;
  if (paymentId) {
    const id = document.createElement('b'); id.textContent = paymentId;
    $('#pack-paid').replaceChildren('Payment ID: ', id, '. Save it to open the pack on another phone.'); $('#pack-paid').hidden = false;
  }
  await start(fileUrl(pass), () => { $('#viewer-status').textContent = 'The PDF could not be opened here. Use the Download button, or refresh the page.'; });
}

$('#pack-pay').onclick = () => buy({ say: t => { $('#pack-note').textContent = t; }, busy: on => { $('#pack-pay').disabled = on; } });
$('#restore-form').onsubmit = async event => {
  event.preventDefault(); const f = new FormData(event.target), note = $('#restore-note'), button = event.target.querySelector('button');
  button.disabled = true; note.textContent = 'Checking…';
  try { const p = await api('restore', { paymentId: f.get('paymentId'), phone: f.get('phone') }); savePass(p); location.replace(passLink(p)); location.reload(); }
  catch (error) { note.textContent = error.message; button.disabled = false; }
};

// The pass can come from the link (just paid), this browser, or an order paid while the page was closed.
const pass = passFromHash(location.hash) || savedPass() || unpaidOrder();
if (!pass) showBuy();
else {
  try {
    const now = await api('status', pass);
    if (now.status === 'paid') { savePass(pass); if (passFromHash(location.hash)) history.replaceState(null, '', location.pathname); showPdf(pass, now.paymentId); }
    else if (now.status === 'pending') showBuy('Your payment is still being confirmed. Do not pay again. Refresh this page in a minute.');
    else { if (now.status === 'refunded') forgetPass(); showBuy(now.status === 'refunded' ? 'This purchase was refunded.' : ''); }
  } catch (error) {
    if (error.status === 403) { forgetPass(); showBuy(); }
    else { $('#viewer-status').textContent = 'Your purchase could not be checked. Check your internet and refresh this page.'; }
  }
}
