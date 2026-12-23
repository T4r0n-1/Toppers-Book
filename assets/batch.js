(() => {
  const C = window.TBBatch, $ = id => document.getElementById(id), n = C.daysLeft();
  $('year').textContent = new Date().getFullYear();
  $('menu-button').onclick = () => $('menu-button').setAttribute('aria-expanded', String($('nav-links').classList.toggle('open')));
  if (n > 0) { $('days').textContent = n; $('days-label').textContent = n === 1 ? 'day left' : 'days left'; }
  else { $('count').hidden = true; $('hero-note').textContent = 'Boards have started. Message us for doubt support and the next batch.'; }
  $('exam-date').textContent = new Date(C.examDate + 'T00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  $('fee').textContent = C.fee || 'Ask on WhatsApp';
  // The study stage follows the days left, so the page stays right without editing.
  const now = n > 28 ? 0 : n > 10 ? 1 : 2;
  if (n > 0) document.querySelectorAll('.stages li').forEach((li, i) => {
    li.classList.toggle('done', i < now);
    if (i === now) { li.classList.add('now'); const s = document.createElement('span'); s.className = 'tag'; s.textContent = 'Now'; li.querySelector('h3').append(s); }
  });
  const chat = t => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(t)}`;
  $('one').href = chat('Namaste, I want to know about one-to-one online classes for Class 10.');
  $('demo-form').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    const url = chat(`Namaste, I want to book a demo class for the online revision batch.\nName: ${f.get('name').trim()}\nClass: 10 (CBSE)\nSubjects: ${f.get('subject')}\nI am the: ${f.get('who')}`);
    window.open(url, '_blank', 'noopener');
    $('again').href = url; $('sent').hidden = false;
  };
})();
