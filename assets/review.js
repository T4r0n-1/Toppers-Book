// Asks for a review after a test, on the MCQ Tests and Maths practice results. It can always be skipped.
// Reviews go to /admin.html only; nothing appears on the site by itself (functions/_lib/reviews.js).
const NEXT = 'tb-review-next', DAY = 864e5; // when this browser may be asked again
const due = () => { try { return Date.now() >= (Number(localStorage.getItem(NEXT)) || 0); } catch { return true; } };
const later = days => { try { localStorage.setItem(NEXT, String(Date.now() + days * DAY)); } catch { /* private mode: asked again next time */ } };
const WORDS = ['Not good', 'Could be better', 'Okay', 'Good', 'Very good'];

export function askReview(box, result) {
  box.hidden = !due(); box.replaceChildren(); if (box.hidden) return;
  box.innerHTML = `<form class="review-ask" novalidate>
    <h2 id="review-ask-title" tabindex="-1">How was this test?</h2>
    <p>Your review helps us make better tests. You can skip this.</p>
    <fieldset class="review-stars"><legend class="sr-only">Stars</legend>${WORDS.map((w, i) => `<label><input type="radio" name="rating" value="${i + 1}"><span class="sr-only">${i + 1} of 5, ${w}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.4L12 17.3l-5.8 3.1 1.1-6.4L2.6 9.4l6.5-.9z"/></svg></label>`).join('')}<output></output></fieldset>
    <div class="review-more" hidden>
      <label>Your review <textarea name="review" rows="3" maxlength="400" placeholder="What did you like? What should we add?"></textarea></label>
      <label>First name (optional) <input name="name" maxlength="20" autocomplete="off"></label>
      <p class="review-note">We may show your review, first name and score on our website. Do not write your full name, phone number or school.</p>
    </div>
    <p class="review-error" role="alert" hidden></p>
    <div class="review-actions"><button class="button" type="submit" hidden>Send review</button><button class="text-button" type="button">Skip</button></div>
  </form>`;
  const form = box.firstElementChild, more = form.querySelector('.review-more'), error = form.querySelector('.review-error');
  const [send, skip] = form.querySelectorAll('button');
  form.addEventListener('change', () => {
    const n = Number(form.elements.rating.value); if (!n) return;
    form.querySelector('output').textContent = WORDS[n - 1]; more.hidden = send.hidden = false;
    form.querySelectorAll('.review-stars label').forEach((l, i) => l.classList.toggle('on', i < n));
  });
  skip.addEventListener('click', () => { later(1); box.hidden = true; });
  form.addEventListener('submit', async event => {
    event.preventDefault(); error.hidden = true; send.disabled = true; send.textContent = 'Sending…';
    try {
      const response = await fetch('/api/reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ rating: Number(form.elements.rating.value), review: form.elements.review.value, name: form.elements.name.value, ...result }) });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || 'Your review was not sent. Please try again.');
      later(30); box.innerHTML = '<div class="review-ask"><h2 tabindex="-1">Thank you!</h2><p>We got your review.</p></div>'; box.querySelector('h2').focus({ preventScroll: true });
    } catch (problem) {
      error.textContent = problem instanceof TypeError ? 'No internet. Please try again.' : problem.message; error.hidden = false;
      send.disabled = false; send.textContent = 'Send review';
    }
  });
}
