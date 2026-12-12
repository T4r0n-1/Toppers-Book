import { downloads, downloadHref, viewHref, isExternal, isNew, filterDownloads, uniqueValues } from './downloads-data.js';

const $ = s => document.querySelector(s);
const state = { query: '', classLevel: 'all', subject: 'all', category: 'all' };
const items = downloads.slice().sort((a, b) => (b.added || '').localeCompare(a.added || ''));

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') node.className = v; else node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat()) if (c !== null && c !== undefined && c !== false) node.append(c);
  return node;
}

function fillSelect(select, values, allLabel) {
  select.replaceChildren(el('option', { value: 'all' }, allLabel), ...values.map(v => el('option', { value: v }, v)));
}

function chips(container, values, key) {
  const render = () => container.replaceChildren(...['all', ...values].map(v => el('button', { type: 'button', class: 'chip', 'aria-pressed': String(state[key] === v), 'data-value': v }, v === 'all' ? 'All subjects' : v)));
  container.addEventListener('click', e => { const b = e.target.closest('button[data-value]'); if (!b) return; state[key] = b.dataset.value; render(); update(); });
  render();
}

function card(item) {
  const href = downloadHref(item);
  const external = isExternal(item);
  const meta = [item.pages && `${item.pages} pages`, item.sizeMB && `${item.sizeMB} MB`, 'PDF'].filter(Boolean).join(' · ');
  const view = { href: viewHref(item), target: '_blank', rel: 'noopener noreferrer' };
  const actions = [
    el('a', { class: 'button button-small', href, ...(external ? { target: '_blank', rel: 'noopener noreferrer' } : { download: '' }) }, 'Download PDF ↓'),
    el('a', { class: 'button button-small button-outline', ...view }, 'View'),
  ];
  const thumb = item.preview
    ? el('a', { class: 'download-thumb', ...view, 'aria-label': `View ${item.title}` }, el('img', { src: item.preview, alt: `First page of ${item.title}`, loading: 'lazy', width: 560, height: 792 }), el('span', { class: 'download-thumb-label' }, 'View PDF ↗'))
    : el('div', { class: 'download-icon', 'aria-hidden': 'true' }, el('span', {}, 'PDF'));
  return el('article', { class: 'download-card' + (item.preview ? ' has-preview' : '') },
    thumb,
    el('div', { class: 'download-body' },
      el('div', { class: 'download-tags' }, el('span', {}, item.classLevel), el('span', {}, item.subject), el('span', { class: 'tag-cat' }, item.category), isNew(item) && el('span', { class: 'tag-new' }, 'NEW')),
      el('h3', {}, item.title),
      el('p', {}, item.description),
      el('div', { class: 'download-foot' }, el('small', {}, meta), el('div', { class: 'download-actions' }, actions))));
}

function update() {
  const shown = filterDownloads(items, state);
  const list = $('#download-list');
  list.replaceChildren(...shown.map(card));
  $('#download-empty').hidden = shown.length > 0 || items.length === 0;
  $('#download-count').textContent = items.length ? `${shown.length} of ${items.length} PDF${items.length === 1 ? '' : 's'}` : '';
}

if (!items.length) {
  $('#download-tools').hidden = true;
  $('#download-soon').hidden = false;
  document.querySelector('.downloads-stats').hidden = true;
} else {
  $('#stat-total').textContent = items.length;
  $('#stat-subjects').textContent = uniqueValues(items, 'subject').length;
  fillSelect($('#filter-class'), uniqueValues(items, 'classLevel'), 'All classes');
  fillSelect($('#filter-category'), uniqueValues(items, 'category'), 'All types');
  chips($('#subject-chips'), uniqueValues(items, 'subject'), 'subject');
  $('#download-search').addEventListener('input', e => { state.query = e.target.value; update(); });
  $('#filter-class').addEventListener('change', e => { state.classLevel = e.target.value; update(); });
  $('#filter-category').addEventListener('change', e => { state.category = e.target.value; update(); });
  $('#reset-filters').addEventListener('click', () => { Object.assign(state, { query: '', classLevel: 'all', subject: 'all', category: 'all' }); $('#download-search').value = ''; $('#filter-class').value = 'all'; $('#filter-category').value = 'all'; resetChips(); update(); });
  update();
}

function resetChips() { document.querySelectorAll('#subject-chips .chip').forEach(c => c.setAttribute('aria-pressed', String(c.dataset.value === 'all'))); }

$('#menu-button')?.addEventListener('click', () => { const open = $('#nav-links').classList.toggle('open'); $('#menu-button').setAttribute('aria-expanded', String(open)); });
const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
