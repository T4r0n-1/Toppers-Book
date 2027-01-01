// Tabs at the top of every page (the same .nav-links row is written in each HTML file).
(() => {
  // The small ₹99 pack card on every page that does not already have the pack's own pop-up, banner or sale page.
  const data = document.body.dataset;
  if (!('pack' in data || 'packPopup' in data || 'packBanner' in data)) {
    const card = () => setTimeout(() => import('/assets/pack.js?v=18').then(m => m.cardOnly()).catch(() => {}), 1200); // after the page itself is ready
    document.readyState === 'complete' ? card() : addEventListener('load', card);
  }
  import('/assets/pack-offer.js').then(o => o.showPrice()).catch(() => {}); // the ₹99 pack's price after the offer
  import('/assets/social.js').then(s => s.showSocial()).catch(() => {}); // YouTube, Instagram and the other accounts
  const nav = document.getElementById('nav-links'); if (!nav) return;
  // Buyers open their own pack from the tab, which shows both packs (/packs.html) to everyone else. The passes are saved by assets/pack.js.
  try {
    const has = k => JSON.parse(localStorage.getItem(k))?.key, tab = nav.querySelector('.tab-pack'), mine = has('tb-pack-pass') ? '/pack.html' : has('tb-sst-pass') ? '/sst.html' : '';
    if (mine) { tab.textContent = 'My Revision Pack'; tab.href = mine; }
  } catch { /* private mode */ }
  // On phones the row scrolls sideways: bring the open tab into view.
  const now = nav.querySelector('[aria-current]');
  if (now) nav.scrollLeft = now.offsetLeft - (nav.clientWidth - now.offsetWidth) / 2;
})();
