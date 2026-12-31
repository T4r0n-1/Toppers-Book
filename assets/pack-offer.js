// Price of the Maths + Science Revision Pack. CHANGE IT HERE ONLY: the server charges from this file and every page shows it.
// To extend the offer, change `till` (last day, ends at midnight in India). After it the pack costs `regular` by itself.
export const OFFER = Object.freeze({ name: 'New Year offer', price: 99, regular: 299, till: '2027-01-05' });

let skew = 0; // browsers use the server's clock, because a phone's own clock can be wrong
export const setNow = ms => { if (ms > 0) skew = ms - Date.now(); };
const clock = () => Date.now() + skew;
export const endsAt = Date.parse(OFFER.till + 'T00:00:00+05:30') + 864e5;
export const offerOn = (now = clock()) => now < endsAt;
export const price = now => offerOn(now) ? OFFER.price : OFFER.regular;
export const timeLeft = (now = clock()) => {
  const s = Math.max(0, Math.floor((endsAt - now) / 1000));
  return [[Math.floor(s / 86400), 'days'], [Math.floor(s / 3600) % 24, 'hours'], [Math.floor(s / 60) % 60, 'min'], [s % 60, 'sec']];
};
// Pages are written with the offer price; once the offer is over their text changes to the regular one.
export const showPrice = () => {
  if (offerOn()) return;
  const cut = '₹' + OFFER.price, now = '₹' + OFFER.regular;
  document.querySelectorAll('.tab-pack,[data-price]').forEach(e => { if (new RegExp(cut + '(?!\\d)').test(e.textContent)) e.textContent = e.textContent.replaceAll(cut, now); });
};
