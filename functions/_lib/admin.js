// Owner-only admin API: /api/admin/*
//
// Who can get in: only the Google/Firebase accounts whose email is listed in the
// Cloudflare Pages variable ADMIN_EMAILS (comma separated). The email is never
// written in this public repository.
//
// How a PDF goes live: the PDF, its first-page preview and the updated
// assets/downloads-data.js are committed to GitHub in ONE commit using the
// GITHUB_TOKEN secret (fine-grained token, this repository only, Contents: read
// and write). Cloudflare Pages then redeploys the site by itself (about 1 minute).
// Everything here uses free tiers only: no R2, no KV, no paid plan.
import { DOWNLOAD_CATEGORIES, normalizeSubject, validateDownload } from '../../assets/downloads-data.js';

export const MAX_PDF_BYTES = 25 * 1024 * 1024 - 1;   // Cloudflare Pages per-file limit
export const MAX_PREVIEW_BYTES = 2 * 1024 * 1024;
const DATA_PATH = 'assets/downloads-data.js';
const LIST_START = 'export const downloads = [';

export class AdminError extends Error { constructor(status, message) { super(message); this.status = status; } }
const fail = (status, message) => { throw new AdminError(status, message); };

export function adminEmails(env) {
  // Forgiving: accepts commas, semicolons or spaces between emails, and ignores quotes,
  // angle brackets and stray "ADMIN_EMAILS=" text pasted into the value box.
  return String(env.ADMIN_EMAILS || '').replace(/^\s*ADMIN_EMAILS\s*=/i, '').split(/[\s,;]+/)
    .map(e => e.replace(/^["'<`]+|["'>`.]+$/g, '').trim().toLowerCase()).filter(e => e.includes('@'));
}

export function isAdmin(env, user) {
  if (!user || user.emailVerified !== true || typeof user.email !== 'string') return false;
  return adminEmails(env).includes(user.email.toLowerCase());
}

export function slugify(text) {
  return String(text).toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/g, '');
}

// Builds the downloads-data.js entry from the admin form fields.
export function buildEntry(fields, { pages, sizeBytes, previewType = null, today, existingIds = [] }) {
  const clean = key => (typeof fields[key] === 'string' ? fields[key].replace(/\s+/g, ' ').trim() : '');
  const title = clean('title').slice(0, 120);
  const classLevel = clean('classLevel').slice(0, 40);
  const subject = normalizeSubject(clean('subject')).slice(0, 40);
  const description = clean('description').slice(0, 400);
  const category = clean('category');
  const classSlug = slugify(classLevel).replace(/^class-/, 'class');
  let id = [classSlug, slugify(title)].filter(Boolean).join('-').slice(0, 80).replace(/-+$/g, '');
  if (!id) fail(400, 'Please give the PDF a title.');
  if (existingIds.includes(id)) { let n = 2; while (existingIds.includes(`${id}-${n}`)) n += 1; id = `${id}-${n}`; }
  const name = `toppers-code-${id}`;
  const entry = {
    id, title, classLevel, subject, category, description,
    file: `/downloads/${name}.pdf`,
    ...(previewType ? { preview: `/assets/download-previews/${name}.${previewType}` } : {}),
    ...(Number.isInteger(pages) && pages > 0 ? { pages } : {}),
    sizeMB: Math.max(0.1, Math.round(sizeBytes / 1024 / 1024 * 10) / 10),
    added: today,
  };
  const problems = validateDownload(entry);
  if (problems.length) fail(400, 'Please fix: ' + problems.join('; ') + '.');
  return { entry, name };
}

const quote = value => `'${String(value).replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\r?\n/g, ' ')}'`;
export function entrySource(entry) {
  const lines = Object.entries(entry).map(([key, value]) => `    ${key}: ${typeof value === 'number' ? value : quote(value)},`);
  return `  {\n${lines.join('\n')}\n  },\n`;
}

// Puts the new entry first in the list (newest first), keeping the rest of the file as is.
export function insertEntry(source, entry) {
  const at = source.indexOf(LIST_START);
  if (at < 0) fail(500, 'Could not find the PDF list in downloads-data.js.');
  const lineEnd = source.indexOf('\n', at) + 1;
  return source.slice(0, lineEnd) + entrySource(entry) + source.slice(lineEnd);
}

export function existingIdsIn(source) {
  return [...source.matchAll(/^\s*id:\s*'([^']+)'/gm)].map(m => m[1]);
}

export function looksLikePdf(bytes) {
  return bytes.length > 5 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46 && bytes[4] === 0x2d; // %PDF-
}
// Returns 'webp', 'png' or null. (Safari makes PNG previews, other browsers WebP.)
export function pictureType(bytes) {
  const ascii = (from, to) => String.fromCharCode(...bytes.slice(from, to));
  if (bytes.length > 12 && ascii(0, 4) === 'RIFF' && ascii(8, 12) === 'WEBP') return 'webp';
  if (bytes.length > 8 && bytes[0] === 0x89 && ascii(1, 4) === 'PNG') return 'png';
  return null;
}

function toBase64(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(binary);
}
function fromBase64(text) { return Uint8Array.from(atob(text.replace(/\s/g, '')), c => c.charCodeAt(0)); }

function githubSettings(env) {
  if (!env.GITHUB_TOKEN) fail(503, 'Upload is not switched on yet: add the GITHUB_TOKEN secret in Cloudflare Pages settings.');
  const repo = env.GITHUB_REPO || 'T4r0n-1/Toppers-Book';
  const branch = env.GITHUB_BRANCH || 'main';
  return { repo, branch, token: env.GITHUB_TOKEN };
}

async function github(settings, path, options = {}) {
  const response = await fetch(`https://api.github.com/repos/${settings.repo}/${path}`, {
    ...options,
    headers: { Authorization: `Bearer ${settings.token}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'toppers-books-admin', ...(options.body ? { 'Content-Type': 'application/json' } : {}) },
  });
  if (response.status === 401 || response.status === 403) fail(503, 'GitHub refused the upload token. Check that GITHUB_TOKEN is valid and has Contents: read and write on this repository.');
  if (!response.ok) fail(502, `GitHub said ${response.status}. Please try again in a minute.`);
  return response.json();
}

async function readDataFile(settings) {
  const file = await github(settings, `contents/${DATA_PATH}?ref=${encodeURIComponent(settings.branch)}`);
  return new TextDecoder().decode(fromBase64(file.content));
}

// One commit with all files, so the site never shows a card without its PDF.
async function commitFiles(settings, files, message) {
  const ref = await github(settings, `git/ref/heads/${encodeURIComponent(settings.branch)}`);
  const parent = await github(settings, `git/commits/${ref.object.sha}`);
  const tree = [];
  for (const file of files) {
    const blob = await github(settings, 'git/blobs', { method: 'POST', body: JSON.stringify(typeof file.content === 'string' ? { content: file.content, encoding: 'utf-8' } : { content: toBase64(file.content), encoding: 'base64' }) });
    tree.push({ path: file.path, mode: '100644', type: 'blob', sha: blob.sha });
  }
  const newTree = await github(settings, 'git/trees', { method: 'POST', body: JSON.stringify({ base_tree: parent.tree.sha, tree }) });
  const commit = await github(settings, 'git/commits', { method: 'POST', body: JSON.stringify({ message, tree: newTree.sha, parents: [ref.object.sha] }) });
  await github(settings, `git/refs/heads/${encodeURIComponent(settings.branch)}`, { method: 'PATCH', body: JSON.stringify({ sha: commit.sha }) });
  return commit;
}

function todayInIndia(now = Date.now()) {
  return new Date(now + 5.5 * 3600 * 1000).toISOString().slice(0, 10);
}

export async function uploadPdf(request, env) {
  if (Number(request.headers.get('Content-Length')) > MAX_PDF_BYTES + MAX_PREVIEW_BYTES + 64 * 1024) fail(413, 'The PDF is over 25 MB. Compress it first (for example with ilovepdf.com) and try again.');
  const settings = githubSettings(env);
  let form;
  try { form = await request.formData(); } catch { fail(400, 'The upload could not be read. Please try again.'); }
  const pdf = form.get('pdf');
  if (!pdf || typeof pdf === 'string') fail(400, 'Choose a PDF file.');
  if (pdf.size > MAX_PDF_BYTES) fail(413, 'The PDF is over 25 MB. Compress it first (for example with ilovepdf.com) and try again.');
  const pdfBytes = new Uint8Array(await pdf.arrayBuffer());
  if (!looksLikePdf(pdfBytes)) fail(400, 'That file is not a PDF.');
  const preview = form.get('preview');
  let previewBytes = null, previewType = null;
  if (preview && typeof preview !== 'string' && preview.size > 0) {
    if (preview.size > MAX_PREVIEW_BYTES) fail(413, 'The first-page preview is too large.');
    previewBytes = new Uint8Array(await preview.arrayBuffer());
    previewType = pictureType(previewBytes);
    if (!previewType) fail(400, 'The first-page preview must be a WebP or PNG picture.');
  }
  const pages = Number(form.get('pages'));
  const fields = Object.fromEntries(['title', 'classLevel', 'subject', 'category', 'description'].map(key => [key, form.get(key)]));
  if (!DOWNLOAD_CATEGORIES.includes(fields.category)) fail(400, 'Pick a type for the PDF.');

  const source = await readDataFile(settings);
  const { entry, name } = buildEntry(fields, { pages, sizeBytes: pdfBytes.length, previewType, today: todayInIndia(), existingIds: existingIdsIn(source) });
  const files = [
    { path: `downloads/${name}.pdf`, content: pdfBytes },
    ...(previewBytes ? [{ path: `assets/download-previews/${name}.${previewType}`, content: previewBytes }] : []),
    { path: DATA_PATH, content: insertEntry(source, entry) },
  ];
  const commit = await commitFiles(settings, files, `Add the ${entry.title} free PDF (uploaded from the admin panel)`);
  return { ok: true, entry, commit: commit.sha.slice(0, 7) };
}
