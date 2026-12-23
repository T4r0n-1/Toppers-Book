import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { adminEmails, isAdmin, slugify, buildEntry, insertEntry, existingIdsIn, looksLikePdf, pictureType, uploadPdf } from '../functions/_lib/admin.js';
import { onRequest } from '../functions/api/[[path]].js';
import { validateDownload } from '../assets/downloads-data.js';

const env = { ADMIN_EMAILS: ' Owner@Example.com , second@example.com' };
const fields = { title: "Chemistry Formulas ka Code", classLevel: 'Class 10', subject: 'Science', category: 'Formula sheet', description: "All formulas. Teacher's favourite!" };

test('only listed, verified emails are admins; no list means nobody', () => {
  assert.deepEqual(adminEmails(env), ['owner@example.com', 'second@example.com']);
  assert.equal(isAdmin(env, { email: 'OWNER@example.com', emailVerified: true }), true);
  assert.equal(isAdmin(env, { email: 'owner@example.com', emailVerified: false }), false);
  assert.equal(isAdmin(env, { email: 'someone@example.com', emailVerified: true }), false);
  assert.equal(isAdmin({}, { email: 'owner@example.com', emailVerified: true }), false);
  assert.deepEqual(adminEmails({ ADMIN_EMAILS: '"Owner@Gmail.com"' }), ['owner@gmail.com']);
  assert.deepEqual(adminEmails({ ADMIN_EMAILS: 'ADMIN_EMAILS=a@x.com; b@y.com <c@z.com>' }), ['a@x.com', 'b@y.com', 'c@z.com']);
  assert.equal(isAdmin({ ADMIN_EMAILS: '' }, { email: '', emailVerified: true }), false);
});

test('entry is built in the same shape as hand-written ones and passes validation', () => {
  const { entry, name } = buildEntry(fields, { pages: 12, sizeBytes: 1.26 * 1024 * 1024, previewType: 'webp', today: '2026-12-11' });
  assert.equal(entry.id, 'class10-chemistry-formulas-ka-code');
  assert.equal(name, 'toppers-code-class10-chemistry-formulas-ka-code');
  assert.equal(entry.file, '/downloads/toppers-code-class10-chemistry-formulas-ka-code.pdf');
  assert.equal(entry.preview, '/assets/download-previews/toppers-code-class10-chemistry-formulas-ka-code.webp');
  assert.equal(entry.sizeMB, 1.3); assert.equal(entry.pages, 12); assert.equal(entry.added, '2026-12-11');
  assert.deepEqual(validateDownload(entry), []);
  const again = buildEntry(fields, { pages: 0, sizeBytes: 1000, today: '2026-12-11', existingIds: [entry.id] }).entry;
  assert.equal(again.id, entry.id + '-2'); assert.equal(again.preview, undefined); assert.equal(again.pages, undefined); assert.equal(again.sizeMB, 0.1);
  assert.equal(buildEntry({ ...fields, subject: 'SST' }, { sizeBytes: 1000, today: '2026-12-11' }).entry.subject, 'Social Science');
  assert.throws(() => buildEntry({ ...fields, title: '!!!' , classLevel: ''}, { sizeBytes: 1, today: '2026-12-11' }));
  assert.throws(() => buildEntry({ ...fields, category: 'Nope' }, { sizeBytes: 1, today: '2026-12-11' }));
});

test('new entry goes first in the real downloads-data.js and the file still imports', async () => {
  const source = readFileSync(new URL('../assets/downloads-data.js', import.meta.url), 'utf8');
  const before = existingIdsIn(source);
  assert.ok(before.length >= 5);
  const { entry } = buildEntry(fields, { pages: 3, sizeBytes: 5e5, previewType: 'png', today: '2026-12-11', existingIds: before });
  const updated = insertEntry(source, entry);
  const module = await import('data:text/javascript;base64,' + Buffer.from(updated).toString('base64'));
  assert.equal(module.downloads[0].id, entry.id);
  assert.equal(module.downloads[0].description, "All formulas. Teacher's favourite!");
  assert.equal(module.downloads.length, before.length + 1);
  assert.deepEqual(existingIdsIn(updated), [entry.id, ...before]);
});

test('file checks', () => {
  assert.equal(looksLikePdf(new TextEncoder().encode('%PDF-1.7 ...')), true);
  assert.equal(looksLikePdf(new TextEncoder().encode('<html>')), false);
  assert.equal(pictureType(new TextEncoder().encode('RIFF\0\0\0\0WEBPVP8 ')), 'webp');
  assert.equal(pictureType(Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, 0])), 'png');
  assert.equal(pictureType(new TextEncoder().encode('GIF89a.......')), null);
});

test('admin API refuses without sign-in and without the upload token', async () => {
  const me = await onRequest({ request: new Request('https://site.test/api/admin/me'), env });
  assert.equal(me.status, 401);
  const wrong = await onRequest({ request: new Request('https://site.test/api/admin/pdf', { method: 'GET' }), env });
  assert.equal(wrong.status, 405);
  const foreign = await onRequest({ request: new Request('https://site.test/api/admin/pdf', { method: 'POST', headers: { Origin: 'https://evil.test' } }), env });
  assert.equal(foreign.status, 403);
  const unknown = await onRequest({ request: new Request('https://site.test/api/admin/delete-all'), env });
  assert.equal(unknown.status, 404);
  await assert.rejects(uploadPdf(new Request('https://site.test/api/admin/pdf', { method: 'POST', body: new FormData() }), {}), /GITHUB_TOKEN/);
});

test('upload commits PDF, preview and list in one commit', async () => {
  const source = readFileSync(new URL('../assets/downloads-data.js', import.meta.url), 'utf8');
  const calls = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (url, options = {}) => {
    const path = String(url).replace('https://api.github.com/repos/T4r0n-1/Toppers-Book/', '');
    const body = options.body ? JSON.parse(options.body) : null;
    calls.push({ path, method: options.method || 'GET', body });
    const reply = data => new Response(JSON.stringify(data), { status: 200 });
    if (path.startsWith('contents/')) return reply({ content: Buffer.from(source).toString('base64') });
    if (path.startsWith('git/ref/')) return reply({ object: { sha: 'parent' } });
    if (path === 'git/commits/parent') return reply({ tree: { sha: 'basetree' } });
    if (path === 'git/blobs') return reply({ sha: 'blob' + calls.length });
    if (path === 'git/trees') return reply({ sha: 'newtree' });
    if (path === 'git/commits') return reply({ sha: 'abcdef1234' });
    if (path.startsWith('git/refs/')) return reply({});
    return new Response('{}', { status: 404 });
  };
  try {
    const form = new FormData();
    for (const [k, v] of Object.entries(fields)) form.append(k, v);
    form.append('pages', '4');
    form.append('pdf', new Blob(['%PDF-1.4 test']), 'x.pdf');
    form.append('preview', new Blob([Uint8Array.from([0x89, 0x50, 0x4e, 0x47, 13, 10, 26, 10, 1, 2])]), 'p');
    const result = await uploadPdf(new Request('https://site.test/api/admin/pdf', { method: 'POST', body: form }), { GITHUB_TOKEN: 't' });
    assert.equal(result.entry.preview, '/assets/download-previews/toppers-code-class10-chemistry-formulas-ka-code.png');
    const tree = calls.find(c => c.path === 'git/trees').body.tree.map(t => t.path);
    assert.deepEqual(tree, ['downloads/toppers-code-class10-chemistry-formulas-ka-code.pdf', 'assets/download-previews/toppers-code-class10-chemistry-formulas-ka-code.png', 'assets/downloads-data.js']);
    assert.deepEqual(calls.at(-1), { path: 'git/refs/heads/main', method: 'PATCH', body: { sha: 'abcdef1234' } });
    const bad = new FormData(); for (const [k, v] of Object.entries(fields)) bad.append(k, v); bad.append('pdf', new Blob(['<html>']), 'x.pdf');
    await assert.rejects(uploadPdf(new Request('https://site.test/api/admin/pdf', { method: 'POST', body: bad }), { GITHUB_TOKEN: 't' }), /not a PDF/);
  } finally { globalThis.fetch = realFetch; }
});
