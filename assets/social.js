// Toppers Code's social accounts, shown in every page's footer and wherever a page has <div data-social></div>.
// CHANGE LINKS HERE ONLY: one line for each account. Only add accounts Tarun has confirmed.
export const SOCIAL = [
  { id: 'youtube', name: 'YouTube', url: 'https://www.youtube.com/@topperscode' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/toppers_code/' },
  { id: 'whatsapp', name: 'WhatsApp', url: 'https://wa.me/918384871987' }
];
const ICONS = {
  youtube: '<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8ZM10 15V9l5.2 3L10 15Z" fill="currentColor"/>',
  instagram: '<g fill="none" stroke="currentColor" stroke-width="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="16.8" cy="7.2" r="1.3" fill="currentColor"/>',
  facebook: '<path d="M13.7 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3A21 21 0 0 0 14.5 4.2c-2.3 0-3.9 1.4-3.9 4v2.2H8v3h2.6V21h3.1Z" fill="currentColor"/>',
  whatsapp: '<path d="M4 20l1.2-4A8 8 0 1 1 8.3 19L4 20Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.2 7.9c-.9.6-1 1.9-.2 3.3a8.5 8.5 0 0 0 3.6 3.5c1.4.7 2.7.5 3.2-.5.2-.4.1-.7-.2-.9l-1.4-.8c-.3-.2-.6-.1-.8.2l-.5.6c-1.2-.5-2.1-1.4-2.6-2.5l.6-.6c.2-.2.3-.5.2-.8l-.7-1.4c-.2-.3-.7-.4-1.2-.1Z" fill="currentColor"/>'
};
const row = () => {
  const box = document.createElement('div'); box.className = 'social';
  const label = document.createElement('span'); label.textContent = 'Follow Toppers Code'; box.append(label);
  for (const s of SOCIAL) {
    const a = document.createElement('a');
    a.href = s.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.dataset.to = s.id;
    a.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">${ICONS[s.id]}</svg>`;
    a.append(s.name); box.append(a);
  }
  return box;
};
export const showSocial = () => {
  for (const spot of document.querySelectorAll('[data-social]')) spot.replaceChildren(row());
  const foot = document.querySelector('.footer,.practice-footer,.ps-foot'); if (!foot || foot.querySelector('.social')) return;
  const end = foot.querySelector('.footer-bottom');
  if (!end) (foot.querySelector('.ps-in') || foot).prepend(row());
  else if (end.classList.contains('wrap')) { const r = row(); r.classList.add('wrap'); end.before(r); }
  else end.before(row());
};
