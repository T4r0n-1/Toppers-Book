// Everything on sale as paid PDFs. The server charges from this file and the pages show it.
// One pack's price, its cut price and the last day of the offer are in pack-offer.js. Both packs together: here.
import { OFFER, offerOn, price } from './pack-offer.js';
export const BOTH_PRICE = 189;
const both = now => offerOn(now) ? BOTH_PRICE : OFFER.regular * 2;
export const PLANS = Object.freeze({
  // The id stays the same, so anyone who bought the first pack also opens this one.
  'board-pack-30': { title: 'Maths + Science Revision Pack', files: ['maths', 'science'], page: '/pack.html', label: 'for 2 PDFs', regular: OFFER.regular, price },
  'sst-pack': { title: 'SST Revision Pack', files: ['sst'], page: '/sst.html', label: 'for the SST PDF', regular: OFFER.regular, price },
  // Sold on both pages; `page` is where a buyer lands after Razorpay's full page or "Already paid?".
  'both-packs': { title: 'Maths + Science and SST Packs', files: ['maths', 'science', 'sst'], page: '/sst.html', label: 'for all 3 PDFs', regular: OFFER.regular * 2, price: both }
});
export const MAIN = 'board-pack-30';
