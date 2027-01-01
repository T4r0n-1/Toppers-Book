// Owner-only admin panel. The real lock is on the server (/api/admin/*), which
// checks the signed-in Google account against ADMIN_EMAILS; this page only shows
// or hides the form.
import { downloads, DOWNLOAD_CATEGORIES, DOWNLOAD_SUBJECTS, orderedValues, normalizeSubject } from './downloads-data.js';
import { tests } from './tests-data.js';

const $ = s => document.querySelector(s);
const NEW_SUBJECT = '__new__';
const MAX_BYTES = 25 * 1024 * 1024 - 1;
let auth, sdk, user = null, picked = null;

function setStatus(text, kind = '') { const node = $('#form-status'); node.textContent = text; node.dataset.kind = kind; }
function gate(text, showButton) { $('#gate').hidden = false; $('#panel').hidden = true; $('#gate-text').textContent = text; $('#google-sign-in').hidden = !showButton; }

async function api(path, options = {}) {
  const token = await user.getIdToken();
  const response = await fetch('/api/admin/' + path, { ...options, headers: { Authorization: 'Bearer ' + token, ...options.headers } });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) { const error = new Error(body.error || 'Something went wrong. Please try again.'); error.status = response.status; throw error; }
  return body;
}

function renderLiveList() {
  const items = downloads.slice().sort((a, b) => (b.added || '').localeCompare(a.added || ''));
  $('#live-list').replaceChildren(...items.map(item => {
    const li = document.createElement('li');
    const link = document.createElement('a'); link.href = item.file || item.url; link.target = '_blank'; link.rel = 'noopener'; link.textContent = item.title;
    const meta = document.createElement('span'); meta.textContent = [item.subject, item.category, item.added].join(' · ');
    li.append(link, meta); return li;
  }));
}

function fillChoices() {
  const used = orderedValues(downloads.map(d => ({ subject: normalizeSubject(d.subject) })), 'subject', DOWNLOAD_SUBJECTS);
  const subjects = [...new Set([...DOWNLOAD_SUBJECTS, ...used])];
  $('#f-subject').replaceChildren(new Option('Choose subject…', ''), ...subjects.map(s => new Option(s === 'General' ? 'General (all subjects)' : s, s)), new Option('+ Add a new subject', NEW_SUBJECT));
  $('#f-category').replaceChildren(new Option('Choose type…', ''), ...DOWNLOAD_CATEGORIES.map(c => new Option(c, c)));
}

function toggleNewSubject() {
  const on = $('#f-subject').value === NEW_SUBJECT;
  $('#new-subject-row').hidden = !on;
  if (!on) $('#f-new-subject').value = '';
}
function chosenSubject() {
  return normalizeSubject($('#f-subject').value === NEW_SUBJECT ? $('#f-new-subject').value : $('#f-subject').value);
}

async function onSignedIn() {
  gate('Checking your account…', false);
  try {
    const me = await api('me');
    $('#gate').hidden = true; $('#panel').hidden = false;
    $('#admin-who').textContent = me.email; $('#admin-who').hidden = false; $('#sign-out').hidden = false;
    $('#setup-warning').hidden = me.uploadReady;
    $('#upload-button').disabled = !me.uploadReady;
    showPack(me.pack); showReviews();
  } catch (error) {
    $('#sign-out').hidden = false;
    gate(error.status === 403 && !/ADMIN_EMAILS/.test(error.message) ? `${user.email} is not allowed in the admin panel. Sign out and use the owner account.` : error.message, false);
  }
}

// ---- Student reviews: students wrote these, so they are shown as plain text only ----
async function showReviews() {
  const state = $('#reviews-state'), make = (tag, text, cls) => { const n = document.createElement(tag); n.textContent = text; if (cls) n.className = cls; return n; };
  try {
    const { reviews } = await api('reviews');
    const count = () => { const n = $('#reviews-list').children.length; state.textContent = n ? `${n} review${n === 1 ? '' : 's'}, newest first.` : 'No reviews yet. They appear here when students write them after a test.'; };
    $('#reviews-list').replaceChildren(...reviews.map(r => {
      const li = document.createElement('li'), stars = make('strong', '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating), 'review-rating'), remove = make('button', 'Delete', 'text-button');
      stars.setAttribute('aria-label', r.rating + ' of 5 stars'); stars.setAttribute('role', 'img'); remove.type = 'button';
      const test = r.testId === 'maths-practice' ? 'Maths practice' : tests.find(t => t.id === r.testId)?.title || r.testId;
      const date = new Date(r.createdAt * 1000).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });
      remove.addEventListener('click', async () => {
        if (remove.dataset.sure !== '1') { remove.dataset.sure = '1'; remove.textContent = 'Press again to delete'; setTimeout(() => { remove.dataset.sure = ''; remove.textContent = 'Delete'; }, 4000); return; }
        try { await api('reviews', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: r.id }) }); li.remove(); count(); } catch (error) { state.textContent = error.message; }
      });
      li.append(stars, make('p', r.review), make('span', [r.name || 'No name', test, `${r.score}/${r.total} marks`, date].join(' · ')), remove); return li;
    }));
    count();
  } catch (error) { state.dataset.kind = 'error'; state.textContent = error.message; }
}

// ---- Paid ₹99 pack: goes to private storage, never to GitHub ----
const mb = size => size ? (size / 1024 / 1024).toFixed(1) + ' MB' : 'not uploaded';
function showPack(pack) {
  const missing = [!pack.storage && 'BOOKS (R2 bucket)', !pack.database && 'DB (D1 database)', !pack.payments && 'live Razorpay keys'].filter(Boolean);
  const node = $('#pack-state');
  node.dataset.kind = missing.length ? 'error' : pack.maths && pack.science ? 'ok' : 'warn';
  node.textContent = missing.length ? `Not ready. Missing in Cloudflare Pages settings: ${missing.join(', ')}.`
    : `${pack.maths && pack.science ? 'On sale now.' : 'Not on sale until both PDFs are uploaded.'} Maths: ${mb(pack.maths)}. Science: ${mb(pack.science)}. SST: ${mb(pack.sst)}. Uploading again replaces that PDF.`;
  $('#pack-button').disabled = !pack.storage;
}
$('#pack-form').addEventListener('submit', async event => {
  event.preventDefault();
  const file = $('#pack-input').files[0], node = $('#pack-state'); if (!file) return;
  const say = (text, kind) => { node.textContent = text; node.dataset.kind = kind; };
  if (file.size > 50 * 1024 * 1024) return say('This PDF is over 50 MB. Compress it first and choose it again.', 'error');
  $('#pack-button').disabled = true; say('Uploading…', '');
  try { await api('pack?subject=' + $('#pack-subject').value, { method: 'POST', headers: { 'Content-Type': 'application/pdf' }, body: file }); $('#pack-form').reset(); showPack((await api('me')).pack); }
  catch (error) { say(error.message, 'error'); }
  finally { $('#pack-button').disabled = false; }
});

// ---- First-page preview with the bundled pdf.js (no outside servers) ----
let pdfjs;
async function renderPreview(file) {
  pdfjs ||= await import('./vendor/pdfjs/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = '/assets/vendor/pdfjs/pdf.worker.min.mjs';
  const doc = await pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
  const page = await doc.getPage(1);
  const base = page.getViewport({ scale: 1 });
  const viewport = page.getViewport({ scale: 560 / base.width });
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(viewport.width); canvas.height = Math.round(viewport.height);
  const context = canvas.getContext('2d'); context.fillStyle = '#fff'; context.fillRect(0, 0, canvas.width, canvas.height);
  await page.render({ canvasContext: context, viewport, canvas }).promise;
  const shown = $('#preview-canvas'); shown.width = canvas.width; shown.height = canvas.height; shown.getContext('2d').drawImage(canvas, 0, 0);
  let blob = await new Promise(r => canvas.toBlob(r, 'image/webp', 0.82));
  if (!blob || blob.type !== 'image/webp') blob = await new Promise(r => canvas.toBlob(r, 'image/png'));
  const pages = doc.numPages; await doc.destroy();
  return { blob, pages };
}

async function pickFile(file) {
  picked = null; $('#preview-box').hidden = true; setStatus('');
  if (!file) return;
  if (!/\.pdf$/i.test(file.name) && file.type !== 'application/pdf') { setStatus('That is not a PDF file.', 'error'); return; }
  const mb = (file.size / 1024 / 1024).toFixed(1);
  $('#drop-title').textContent = file.name; $('#drop-sub').textContent = `${mb} MB`;
  if (file.size > MAX_BYTES) { setStatus(`This PDF is ${mb} MB. The limit is 25 MB: compress it first (ilovepdf.com → Compress PDF) and choose it again.`, 'error'); return; }
  setStatus('Making the first-page preview…');
  try {
    const { blob, pages } = await renderPreview(file);
    picked = { file, preview: blob, pages };
    $('#preview-meta').textContent = `${pages} pages · ${mb} MB`; $('#preview-box').hidden = false; setStatus('');
  } catch {
    picked = { file, preview: null, pages: 0 };
    setStatus('Could not make a preview of this PDF. It can still be uploaded, the card will show a PDF icon instead.', 'warn');
  }
}

function upload(form) {
  return new Promise(async (resolve, reject) => {
    const token = await user.getIdToken();
    const xhr = new XMLHttpRequest();
    xhr.open('POST', '/api/admin/pdf');
    xhr.setRequestHeader('Authorization', 'Bearer ' + token);
    xhr.upload.onprogress = e => { if (e.lengthComputable) $('#progress-bar').style.width = Math.round(e.loaded / e.total * 90) + '%'; };
    xhr.onload = () => { let body = {}; try { body = JSON.parse(xhr.responseText); } catch {} xhr.status < 300 ? resolve(body) : reject(new Error(body.error || `Upload failed (${xhr.status}).`)); };
    xhr.onerror = () => reject(new Error('Network problem. Check your internet and try again.'));
    xhr.send(form);
  });
}

async function waitUntilLive(path) {
  for (let i = 0; i < 30; i += 1) {
    await new Promise(r => setTimeout(r, 10000));
    const r = await fetch(path, { method: 'HEAD', cache: 'no-store' }).catch(() => null);
    if (r && r.ok && (r.headers.get('Content-Type') || '').includes('pdf')) return true;
  }
  return false;
}

$('#upload-form').addEventListener('submit', async event => {
  event.preventDefault();
  if (!picked) { setStatus('Choose a PDF first.', 'error'); return; }
  const fields = { title: $('#f-title').value.trim(), classLevel: $('#f-class').value, subject: chosenSubject(), category: $('#f-category').value, description: $('#f-description').value.trim() };
  const missing = Object.entries({ Title: fields.title, Class: fields.classLevel, Subject: fields.subject, Type: fields.category, Description: fields.description }).filter(([, v]) => !v).map(([k]) => k);
  if (missing.length) { setStatus('Please fill: ' + missing.join(', ') + '.', 'error'); return; }
  const form = new FormData();
  for (const [k, v] of Object.entries(fields)) form.append(k, v);
  form.append('pages', String(picked.pages || ''));
  form.append('pdf', picked.file, 'file.pdf');
  if (picked.preview) form.append('preview', picked.preview, 'preview');
  $('#upload-button').disabled = true; $('#progress').hidden = false; $('#progress-bar').style.width = '0';
  setStatus('Uploading…');
  try {
    const result = await upload(form);
    $('#progress-bar').style.width = '100%';
    setStatus(`Uploaded "${result.entry.title}". The site is updating, this takes about 1–2 minutes…`, 'ok');
    const live = await waitUntilLive(result.entry.file);
    setStatus(live ? `"${result.entry.title}" is live on the Free PDFs page.` : `"${result.entry.title}" is uploaded. If it is not on the Free PDFs page in a few minutes, check the Cloudflare Pages deployments.`, 'ok');
    $('#upload-form').reset(); toggleNewSubject(); picked = null; $('#preview-box').hidden = true;
    $('#drop-title').textContent = 'Choose a PDF or drop it here'; $('#drop-sub').textContent = 'Up to 25 MB';
  } catch (error) { setStatus(error.message, 'error'); }
  finally { $('#upload-button').disabled = false; setTimeout(() => { $('#progress').hidden = true; }, 1500); }
});

$('#f-subject').addEventListener('change', () => { toggleNewSubject(); if (!$('#new-subject-row').hidden) $('#f-new-subject').focus(); });
$('#pdf-input').addEventListener('change', e => pickFile(e.target.files[0]));
const zone = $('#drop-zone');
['dragenter', 'dragover'].forEach(t => zone.addEventListener(t, e => { e.preventDefault(); zone.classList.add('over'); }));
['dragleave', 'drop'].forEach(t => zone.addEventListener(t, e => { e.preventDefault(); zone.classList.remove('over'); }));
zone.addEventListener('drop', e => { const f = e.dataTransfer.files[0]; if (f) pickFile(f); });

$('#google-sign-in').addEventListener('click', async () => {
  try { await sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider()); }
  catch (error) { if (error?.code !== 'auth/popup-closed-by-user') gate('Google sign-in did not finish. Please try again.', true); }
});
$('#sign-out').addEventListener('click', async () => { await sdk.signOut(auth); location.reload(); });

fillChoices(); renderLiveList();
try {
  const config = await (await fetch('/api/config')).json();
  if (!config.authEnabled || !config.firebase) throw new Error('Sign-in is switched off right now.');
  const [app, authSdk] = await Promise.all([import('https://www.gstatic.com/firebasejs/12.4.0/firebase-app.js'), import('https://www.gstatic.com/firebasejs/12.4.0/firebase-auth.js')]);
  sdk = authSdk; auth = sdk.getAuth(app.initializeApp(config.firebase));
  sdk.onAuthStateChanged(auth, current => { user = current; if (user) onSignedIn(); else gate('Sign in with the owner Google account to open the admin panel.', true); });
} catch (error) { gate(error.message || 'Could not load sign-in. Please refresh.', false); }
