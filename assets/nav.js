// Tabs at the top of every page (the same .nav-links row is written in each HTML file).
(() => {
  import('/assets/pack-offer.js').then(o => o.showPrice()).catch(() => {}); // the ₹99 pack's price after the offer
  const nav = document.getElementById('nav-links'); if (!nav) return;
  // Buyers see their own pack instead of the offer. The pass is saved by assets/pack.js.
  try { if (JSON.parse(localStorage.getItem('tb-pack-pass'))?.key) nav.querySelector('.tab-pack').textContent = 'My Revision Pack'; } catch { /* private mode */ }
  // On phones the row scrolls sideways: bring the open tab into view.
  const now = nav.querySelector('[aria-current]');
  if (now) nav.scrollLeft = now.offsetLeft - (nav.clientWidth - now.offsetWidth) / 2;
})();
