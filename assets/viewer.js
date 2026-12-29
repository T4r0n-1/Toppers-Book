// Branded PDF viewer for free PDFs: /view?f=<file name in /downloads/>.
// Renders the PDF with the bundled PDF.js so the tab keeps the Toppers favicon
// and title on every browser and phone (a raw .pdf tab shows the browser's icon).
import { downloads, pdfPathFromParam } from './downloads-data.js';

const $ = s => document.querySelector(s);
const status = $('#viewer-status');
const pagesBox = $('#viewer-pages');
const ZOOMS = [0.6, 0.8, 1, 1.25, 1.5, 2];
let zoomIndex = 2;
let doc = null;
let observer = null;
let wired = false;

function fail(message, path) {
  $('#viewer-title').textContent = 'PDF not found';
  status.hidden = false;
  status.replaceChildren(message, ' ');
  if (path) {
    const a = document.createElement('a');
    a.href = path; a.textContent = 'Open the PDF directly';
    status.append(a, ' · ');
  }
  const back = document.createElement('a');
  back.href = '/downloads.html'; back.textContent = 'See all free PDFs';
  status.append(back);
}

const path = pdfPathFromParam(new URLSearchParams(location.search).get('f'));
if (document.body.dataset.pack !== undefined) {
  // /pack.html opens the paid PDF itself, after checking the purchase.
} else if (!path) {
  fail('This PDF link is not valid.');
} else {
  const item = downloads.find(d => d.file === path);
  const title = item ? item.title : path.split('/').pop().replace(/\.pdf$/i, '').replace(/[-_]+/g, ' ');
  document.title = `${title} — Toppers Books`;
  $('#viewer-title').textContent = title;
  const dl = $('#viewer-download');
  dl.href = path;
  start(path);
}

export async function start(src, onFail = () => fail('Sorry, this PDF could not be opened here.', src)) {
  try {
    const pdfjs = await import('./vendor/pdfjs/pdf.min.mjs');
    pdfjs.GlobalWorkerOptions.workerSrc = '/assets/vendor/pdfjs/pdf.worker.min.mjs';
    doc = await pdfjs.getDocument({ url: src, isEvalSupported: false }).promise;
  } catch (err) {
    console.error(err);
    onFail(err);
    return;
  }
  status.hidden = true;
  await layout();
  if (wired) return; // the pack page opens a second PDF in the same viewer
  wired = true;
  $('#zoom-in').addEventListener('click', () => setZoom(1));
  $('#zoom-out').addEventListener('click', () => setZoom(-1));
  let timer;
  let lastWidth = window.innerWidth;
  window.addEventListener('resize', () => {
    if (window.innerWidth === lastWidth) return; // ignore mobile address-bar height changes
    lastWidth = window.innerWidth;
    clearTimeout(timer); timer = setTimeout(layout, 200);
  });
}

function setZoom(step) {
  const next = Math.min(ZOOMS.length - 1, Math.max(0, zoomIndex + step));
  if (next === zoomIndex) return;
  zoomIndex = next;
  layout();
}

function baseWidth() {
  return Math.min(pagesBox.clientWidth || window.innerWidth, 900);
}

async function layout() {
  const zoom = ZOOMS[zoomIndex];
  $('#zoom-label').textContent = Math.round(zoom * 100) + '%';
  pagesBox.classList.toggle('zoomed', zoom > 1);
  const width = Math.round(baseWidth() * zoom);
  const first = await doc.getPage(1);
  const ratio = first.getViewport({ scale: 1 }).height / first.getViewport({ scale: 1 }).width;
  observer?.disconnect();
  const frames = [];
  for (let n = 1; n <= doc.numPages; n++) {
    const frame = document.createElement('div');
    frame.className = 'viewer-page';
    frame.dataset.page = n;
    frame.style.width = width + 'px';
    frame.style.height = Math.round(width * ratio) + 'px';
    const num = document.createElement('span');
    num.className = 'viewer-page-num';
    num.textContent = `${n} / ${doc.numPages}`;
    frame.append(num);
    frames.push(frame);
  }
  pagesBox.replaceChildren(...frames);
  observer = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { observer.unobserve(e.target); renderPage(e.target, width); }
  }, { rootMargin: '1200px 0px' });
  frames.forEach(f => observer.observe(f));
}

async function renderPage(frame, width) {
  const page = await doc.getPage(Number(frame.dataset.page));
  const unscaled = page.getViewport({ scale: 1 });
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  const viewport = page.getViewport({ scale: (width / unscaled.width) * dpr });
  const canvas = document.createElement('canvas');
  canvas.width = Math.floor(viewport.width);
  canvas.height = Math.floor(viewport.height);
  frame.style.height = Math.round(width * unscaled.height / unscaled.width) + 'px';
  await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
  if (!frame.isConnected) return;
  canvas.setAttribute('aria-label', `Page ${frame.dataset.page}`);
  frame.prepend(canvas);
}
