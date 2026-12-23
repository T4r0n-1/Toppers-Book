import { downloads, downloadHref, viewHref, isExternal, isNew, filterDownloads, uniqueValues, orderedValues, normalizeSubject, DOWNLOAD_SUBJECTS, DOWNLOAD_CATEGORIES } from './downloads-data.js';

const $ = s => document.querySelector(s);
const state = { query: '', classLevel: 'all', subject: 'all', category: 'all' };
const items = downloads.map(d => ({ ...d, subject: normalizeSubject(d.subject) })).sort((a, b) => (b.added || '').localeCompare(a.added || ''));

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

const slug = text => text.toLowerCase().replace(/[^a-z0-9]+/g, '-');
const inSubject = () => items.filter(i => state.subject === 'all' || i.subject === state.subject);

function tab(key, value, label, count) {
  return el('button', { type: 'button', class: key === 'subject' ? 'subject-tab' : 'chip', 'aria-pressed': String(state[key] === value), 'data-value': value }, label, el('span', { class: 'tab-count' }, String(count)));
}

function renderTabs() {
  const subjects = orderedValues(items, 'subject', DOWNLOAD_SUBJECTS);
  $('#subject-tabs').replaceChildren(tab('subject', 'all', 'All subjects', items.length), ...subjects.map(v => tab('subject', v, v, items.filter(i => i.subject === v).length)));
  const pool = inSubject();
  const types = orderedValues(pool, 'category', DOWNLOAD_CATEGORIES);
  $('#type-tabs').replaceChildren(tab('category', 'all', 'All types', pool.length), ...types.map(v => tab('category', v, v, pool.filter(i => i.category === v).length)));
}

function pickTab(key, value) {
  state[key] = value;
  // A type that this subject does not have would show an empty page.
  if (key === 'subject' && !inSubject().some(i => i.category === state.category)) state.category = 'all';
  renderTabs(); update();
  const hash = [state.subject, state.category].map(slug).join('/').replace(/\/all$/, '');
  history.replaceState(null, '', hash === 'all' ? location.pathname + location.search : '#' + hash);
}

function onTabClick(container, key) {
  container.addEventListener('click', e => {
    const button = e.target.closest('button[data-value]'); if (!button) return;
    pickTab(key, button.dataset.value);
    [...container.children].find(b => b.dataset.value === state[key])?.focus();
  });
}

// Shareable links: /downloads.html#science or /downloads.html#science/important-diagrams
function readHash() {
  const [subject, category] = location.hash.slice(1).split('/');
  state.subject = uniqueValues(items, 'subject').find(v => slug(v) === subject) || 'all';
  state.category = uniqueValues(inSubject(), 'category').find(v => slug(v) === category) || 'all';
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
  // All subjects: one section per subject. Inside a subject: one section per type.
  const [key, order] = state.subject === 'all' ? ['subject', DOWNLOAD_SUBJECTS] : ['category', DOWNLOAD_CATEGORIES];
  list.replaceChildren(...orderedValues(shown, key, order).map(name => {
    const group = shown.filter(i => i[key] === name);
    return el('section', { class: 'download-group', 'aria-label': name },
      el('h2', { class: 'download-group-title' }, name, el('span', {}, `${group.length} PDF${group.length === 1 ? '' : 's'}`)),
      el('div', { class: 'download-list' }, group.map(card)));
  }));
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
  const classes = uniqueValues(items, 'classLevel');
  fillSelect($('#filter-class'), classes, 'All classes');
  $('.download-selects').hidden = classes.length < 2;
  onTabClick($('#subject-tabs'), 'subject'); onTabClick($('#type-tabs'), 'category');
  window.addEventListener('hashchange', () => { readHash(); renderTabs(); update(); });
  $('#download-search').addEventListener('input', e => { state.query = e.target.value; update(); });
  $('#filter-class').addEventListener('change', e => { state.classLevel = e.target.value; update(); });
  $('#reset-filters').addEventListener('click', () => { Object.assign(state, { query: '', classLevel: 'all', category: 'all' }); $('#download-search').value = ''; $('#filter-class').value = 'all'; pickTab('subject', 'all'); });
  readHash(); renderTabs(); update();
}

$('#menu-button')?.addEventListener('click', () => { const open = $('#nav-links').classList.toggle('open'); $('#menu-button').setAttribute('aria-expanded', String(open)); });
const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
