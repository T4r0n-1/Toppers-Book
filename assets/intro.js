// Book-opening intro on the home page: once per browser session, skipped for reduced motion.
(() => {
  const root = document.documentElement;
  try {
    if (sessionStorage.getItem('tbIntroSeen') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    sessionStorage.setItem('tbIntroSeen', '1');
  } catch { return; }
  root.classList.add('tb-intro-on');
  let done = false;
  const end = () => {
    if (done) return;
    done = true;
    root.classList.remove('tb-intro-on');
  };
  setTimeout(end, 5000);
  document.addEventListener('keydown', event => { if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') end(); }, { once: true });
  document.addEventListener('DOMContentLoaded', () => {
    const intro = document.querySelector('.tb-intro');
    if (!intro) return end();
    intro.addEventListener('animationend', event => { if (event.target === intro) end(); });
    intro.addEventListener('click', end);
  });
})();
