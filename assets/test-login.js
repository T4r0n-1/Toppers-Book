// Sign-in before a test (MCQ Tests and Maths practice). Uses the same Firebase login as the rest of the site,
// so one account works for tests, My Books and checkout. Free PDFs and the ₹99 pack never ask for it.
// Email first: Google does not allow its sign-in inside the Instagram and Facebook browsers.
import { authMessage, passwordReset } from './auth-helpers.js';
import firebaseConfig from './firebase-config.js';

const SDK = 'https://www.gstatic.com/firebasejs/12.4.0/';
export const inAppBrowser = ua => /Instagram|FBAN|FBAV|FB_IAB|Snapchat|Line\/|; wv\)/i.test(ua || '');

let ready;
function load() {
  ready ||= (async () => {
    const [app, sdk] = await Promise.all([import(SDK + 'firebase-app.js'), import(SDK + 'firebase-auth.js')]);
    const auth = sdk.getAuth(app.initializeApp({ ...firebaseConfig })); auth.languageCode = 'en';
    await auth.authStateReady();
    return { sdk, auth };
  })().catch(error => { ready = null; throw error; });
  return ready;
}

// One button for both: signs in, or makes the account when this email is new.
export async function enter(sdk, auth, email, password) {
  try { return (await sdk.signInWithEmailAndPassword(auth, email, password)).user; }
  catch (error) {
    if (!['auth/invalid-credential', 'auth/invalid-login-credentials', 'auth/user-not-found'].includes(error?.code)) throw error;
    if (password.length < 8) throw Object.assign(new Error(), { code: 'short' });
    try { return (await sdk.createUserWithEmailAndPassword(auth, email, password)).user; }
    catch (problem) { throw problem?.code === 'auth/email-already-in-use' ? Object.assign(new Error(), { code: 'wrong' }) : problem; }
  }
}
const OWN = {
  short: 'New here? Choose a password of 8 or more letters or numbers. If you already have an account, check your password.',
  wrong: 'This email already has an account, but the password did not match. Try again, use Google, or tap Forgot password.'
};

const GOOGLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12V14h5.4a4.5 4.5 0 0 1-2 3v2.5h3.3c1.9-1.8 2.9-4.3 2.9-7.3Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.7-2.5L15.4 17c-.9.6-2 1-3.4 1-2.6 0-4.9-1.8-5.7-4.1H2.9v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.3 13.9a6 6 0 0 1 0-3.8V7.5H2.9a10 10 0 0 0 0 9l3.4-2.6Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A9.6 9.6 0 0 0 12 2a10 10 0 0 0-9.1 5.5l3.4 2.6C7.1 7.8 9.4 6 12 6Z"/></svg>';
let dialog;
function build() {
  if (dialog) return dialog;
  dialog = document.createElement('dialog'); dialog.className = 'tl'; dialog.setAttribute('aria-labelledby', 'tl-title');
  const inside = inAppBrowser(navigator.userAgent);
  dialog.innerHTML = `<button type="button" class="tl-x" aria-label="Close">×</button>
    <h2 id="tl-title">Sign in to start the test</h2><p>It is free, and you stay signed in on this phone or computer.</p>
    ${inside ? '' : `<button type="button" class="tl-google">${GOOGLE}Continue with Google</button><p class="tl-or">or use your email</p>`}
    <form novalidate><label>Email <input name="email" type="email" autocomplete="email" inputmode="email" autocapitalize="none" spellcheck="false" maxlength="254"></label>
      <label>Password <input name="password" type="password" autocomplete="current-password" maxlength="128"></label>
      <label class="tl-show"><input type="checkbox"> Show password</label>
      <p class="tl-hint">New here? Choose any password with 8 or more letters or numbers, and we will make your account.</p>
      <p class="tl-error" role="alert" hidden></p>
      <button class="button" type="submit">Continue to the test</button></form>
    <button type="button" class="tl-forgot">Forgot password?</button>
    ${inside ? '<p class="tl-small">Want to use Google? Tap the three dots at the top, choose “Open in browser”, then sign in there.</p>' : ''}
    <p class="tl-small">By continuing you agree to our <a href="/terms.html" target="_blank" rel="noopener">Terms</a> and <a href="/privacy.html" target="_blank" rel="noopener">Privacy Policy</a>. Under 18? Ask a parent first.</p>`;
  document.body.append(dialog); return dialog;
}

function ask({ sdk, auth }) {
  const box = build(), form = box.querySelector('form'), error = box.querySelector('.tl-error');
  const buttons = [...box.querySelectorAll('button:not(.tl-x)')], submit = form.querySelector('[type=submit]');
  const say = (text, good) => { error.textContent = text; error.hidden = !text; error.classList.toggle('good', !!good); };
  const busy = on => { buttons.forEach(b => { b.disabled = on; }); submit.textContent = on ? 'Please wait…' : 'Continue to the test'; };
  return new Promise(resolve => {
    let done = false;
    const run = async work => {
      say(''); busy(true);
      try { await work(); done = true; box.close(); }
      // Never keep a student from a free test because the free sign-in plan is full for the day.
      catch (problem) { if (problem?.code === 'auth/quota-exceeded') { done = true; box.close(); } else say(OWN[problem?.code] || authMessage(problem)); }
      finally { busy(false); }
    };
    box.onclose = () => { form.elements.password.value = ''; say(''); resolve(done); };
    box.querySelector('.tl-x').onclick = () => box.close();
    const google = box.querySelector('.tl-google');
    if (google) google.onclick = () => run(() => sdk.signInWithPopup(auth, new sdk.GoogleAuthProvider()));
    box.querySelector('.tl-show input').onchange = e => { form.elements.password.type = e.target.checked ? 'text' : 'password'; };
    box.querySelector('.tl-forgot').onclick = async () => {
      if (!form.elements.email.value.trim() || !form.elements.email.checkValidity()) { say('Write your email above first, then tap Forgot password.'); form.elements.email.focus(); return; }
      busy(true);
      try { say(await passwordReset(sdk, auth, form.elements.email.value.trim(), location.origin + location.pathname), true); } catch (problem) { say(authMessage(problem)); } finally { busy(false); }
    };
    form.onsubmit = event => {
      event.preventDefault(); const { email, password } = form.elements;
      if (!email.value.trim() || !email.checkValidity()) { say('Write your email, like name@gmail.com.'); return email.focus(); }
      if (!password.value) { say('Write your password.'); return password.focus(); }
      run(() => enter(sdk, auth, email.value.trim(), password.value));
    };
    box.showModal();
  });
}

// true: signed in, start the test. false: the student closed the window.
export async function signedIn(button) {
  const text = button?.textContent; if (button) { button.disabled = true; button.textContent = 'Please wait…'; }
  let login;
  try { login = await load(); }
  catch { return true; } // sign-in could not load at all: the test still opens
  finally { if (button) { button.disabled = false; button.textContent = text; } }
  return login.auth.currentUser ? true : ask(login);
}

// "Signed in as …" with Sign out, for phones that are shared.
export async function showAccount(node) {
  let login; try { login = await load(); } catch { return; }
  login.sdk.onAuthStateChanged(login.auth, user => {
    node.hidden = false; if (!user) { node.textContent = 'You need a free account to start. It takes a few seconds.'; return; }
    const out = document.createElement('button'); out.type = 'button'; out.className = 'text-button'; out.textContent = 'Sign out';
    out.onclick = () => login.sdk.signOut(login.auth); node.replaceChildren(`Signed in as ${user.email || user.displayName || 'student'}. `, out);
  });
}
