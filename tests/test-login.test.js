import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { enter, inAppBrowser } from '../assets/test-login.js';
const read = p => readFile(new URL('../' + p, import.meta.url), 'utf8');
const refuse = code => async () => { throw Object.assign(new Error(code), { code }); };

test('one form signs in, or makes the account for a new email', async () => {
  const made = [], user = { uid: 'a' };
  assert.equal(await enter({ signInWithEmailAndPassword: async () => ({ user }) }, {}, 'a@b.test', 'x'), user);
  const fresh = { signInWithEmailAndPassword: refuse('auth/invalid-credential'), createUserWithEmailAndPassword: async (_, email) => { made.push(email); return { user }; } };
  assert.equal(await enter(fresh, {}, 'new@b.test', 'longenough'), user); assert.deepEqual(made, ['new@b.test']);
  await assert.rejects(enter(fresh, {}, 'new@b.test', 'short'), { code: 'short' }); assert.equal(made.length, 1);
  await assert.rejects(enter({ ...fresh, createUserWithEmailAndPassword: refuse('auth/email-already-in-use') }, {}, 'a@b.test', 'wrongpass'), { code: 'wrong' });
  await assert.rejects(enter({ ...fresh, signInWithEmailAndPassword: refuse('auth/too-many-requests') }, {}, 'a@b.test', 'longenough'), { code: 'auth/too-many-requests' }); assert.equal(made.length, 1);
});

test('Google is not offered inside the Instagram and Facebook browsers', () => {
  assert.equal(inAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/22A Instagram 350.0.0.0'), true);
  assert.equal(inAppBrowser('Mozilla/5.0 (Linux; Android 14; SM-A146B; wv) AppleWebKit/537.36 Version/4.0 Chrome/130.0 Mobile Safari/537.36 [FB_IAB/FB4A;FBAV/480.0;]'), true);
  assert.equal(inAppBrowser('Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Mobile Safari/537.36'), false);
  assert.equal(inAppBrowser('Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'), false);
});

test('tests and practice start behind sign-in; free PDFs and the pack do not', async () => {
  assert.match(await read('assets/tests.js'), /'#start-test'\)\.addEventListener\('click', gated\(begin\)\)/);
  assert.match(await read('assets/practice.js'), /if \(!await signedIn\(/);
  for (const file of ['assets/downloads.js', 'assets/pack.js', 'assets/pack-page.js', 'downloads.html', 'pack.html']) assert.doesNotMatch(await read(file), /test-login/);
});
