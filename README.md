# Toppers Books

Existing hosting: **Cloudflare Pages**, connected to `T4r0n-1/Toppers-Book`.
Public URL: https://topperscode.in/ (www forwards to it by a Cloudflare Redirect Rule).
https://toppers-book.pages.dev/ is the same site and the backup: its student pages forward to the same page on
the main address (`assets/move.js`, first script of every student page), while `/api`, the PDF files and the admin
pages keep answering there, so the Razorpay webhook and the Gmail script still use it. Open
`toppers-book.pages.dev/?backup=1` to stay on it in that tab.

## Current release

The complete CBSE Class 10 Mathematics Standard book is **coming soon**.
The storefront, product details, planned contents, illustrative reader, FAQs,
support links and policy pages work without external account configuration.
No payment is collected and no paid manuscript is public. Google and email/password
sign-in are connected to the owner's `toppers-books` Firebase project. The reader examples are original examples,
explicitly not verified PYQs or final manuscript pages.

Business: GUPTA ENTERPRISES. Brand: Toppers Books.
Address: Tajganj, Agra, Uttar Pradesh 282001, India.
Support: codetoppers@gmail.com / +91 8384871987 (also WhatsApp).
Planned complete-book price: INR 199; TOPPERS50 subtracts INR 50.
Access: 365 days from captured payment; no renewal, download, print or offline access.

## Pages deployment

Keep the existing Pages Git integration. Framework: none. Build command: blank
(or `node scripts/build.mjs` for the curated static output). Build output:
repository root for the existing configuration, or `dist` after the build script.
The root `functions/` folder is Cloudflare Pages Functions source and must stay
at the project root. No npm dependencies are needed for runtime.

`_routes.json` limits Functions to `/api/*`. `_headers` adds browser protections.
Prefer the curated `dist` output before production sales so only web assets and
policy pages are public. Never put PDFs or private page images in this repository.

## Login configuration

The owner supplied their Firebase Web app configuration, stored in
`assets/firebase-config.js`. These are public identifiers, not admin credentials.
The Pages API and the Firebase browser SDK use the same configuration. No Cloudflare
environment variables are required just to enable this configured login.

1. Firebase project: `toppers-books`; Web app: Toppers Books Website.
2. Enable Authentication > Google and Email/Password. Keep Email link and Phone OFF.
3. Authorised domains: `toppers-book.pages.dev`, `topperscode.in`, `www.topperscode.in`.
4. Test Google popup sign-in and email signup/login on phone/desktop. New email
   accounts receive a verification email. Until email verification completes,
   purchases and private reading are denied. The user can reload verification state,
   resend verification after a cooldown, sign out, or request a password reset.
5. Normal password login does not send a sign-in email. Passwords are handled by
   Firebase; the store does not log or persist them. Keep email enumeration protection ON.

For a separate environment, all three `FIREBASE_API_KEY`, `FIREBASE_PROJECT_ID`,
`FIREBASE_AUTH_DOMAIN` can override the public config. Set `AUTH_DISABLED=true` to
temporarily disable sign-in and checkout. Never add a service-account private key.
While the store is closed and D1 is not bound, a verified account sees an empty shelf.

## Customer profiles

Email registration collects full name, Indian mobile number, email and password.
Registration requires the D1 profile binding to be configured so the form never
claims to have saved data with nowhere to store it. Existing Google/email sign-in
continues to work while profile storage is being connected.

After Google sign-in, the customer completes any missing name/mobile details.
My Books includes a My profile form for later edits. The private D1
`customer_profiles` table is keyed by the cryptographically verified Firebase UID.
Email is taken from the token; form-supplied UID/email cannot select another user.
Signed-in, unverified email users may save only their own profile, but still cannot
purchase or read until email verification completes. Phone numbers are explicitly
not SMS-verified. No contact details are saved in localStorage.

New D1 database: apply the full `schema.sql`. Existing D1 database: apply
`migrations/0001-customer-profiles.sql`. Bind the database as `DB` in the Pages
project's production settings, then redeploy. Confirm `/api/config` reports
`profileEnabled:true`, test a signup and Google profile, and check saving persists
after signing out and back in. The D1 binding is not yet connected by this commit.

Checkout uses the saved server profile as the watermark identity. The buyer sees
these details and may edit the profile before payment. Each order snapshots them;
later profile edits do not rewrite previously purchased copies.

Email-link login was replaced because Spark permits only 5 sign-in link emails/day.
Verification/reset mail also has quotas; check current Firebase limits and any
upgraded plan costs in the account. Mobile numbers are collected
at checkout but NOT verified by SMS in this release. Add an SMS verification
provider and verified-number checks before describing numbers as verified.

## Private book and purchase storage (next Cloudflare step)

1. Create a D1 database. Bind it to this Pages project as `DB`.
2. Apply `schema.sql` once through the D1 console or authenticated Wrangler.
3. Create an R2 bucket and bind it as `BOOKS`.
4. Keep public R2 access OFF: no r2.dev URL or public custom domain for this bucket.
5. Render the finished and checked book to portrait A4 PNG pages, maximum 4 MiB
   per page. Upload ONLY to private R2 using this object naming convention:
   `cbse10-maths-standard/pages/0001.png`, `0002.png`, etc.
6. Populate `books.page_count` and `books.chapters_json` with actual page starts,
   for example `[{"title":"Real Numbers","page":1}]`. Do not use illustrative
   pages as the paid book. Keep `is_ready=0` until all chapters are complete and checked.

The API verifies Firebase RS256 token signatures and issuer, audience, time and
verified email claims. R2 reads require a matching, unexpired, non-revoked purchase.
No browser flag, localStorage value, hidden URL or client-provided price grants access.

## Razorpay configuration (after account review)

Keep credentials in Cloudflare encrypted secrets; never commit, email, paste into
HTML, or send through chat:

- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET` (a separate chosen webhook secret)

Webhook endpoint: `https://toppers-book.pages.dev/api/webhook`.
Subscribe to `payment.captured`, `order.paid`, `refund.processed`. Enable automatic
payment capture in Razorpay. All callback signatures are checked with the stored
server order ID. Payment details are fetched server-side; only a captured payment
matching the stored INR amount/order grants access. Refunds revoke the associated
entitlement on full refund. Callback/webhook retries do not extend access.

`SALES_OPEN` must remain absent/false until launch. Both `SALES_OPEN=true` AND
`books.is_ready=1` AND all bindings and live credentials are required for public
checkout. Test keys alone cannot enable this production checkout. Use a separate,
restricted preview environment for sandbox payment testing; do not unlock paid
books or accept public test payments on the production store.

## Required before opening sales

- Finish and check every chapter; verify all PYQ attributions and final contents.
- Review public Terms, Privacy, Digital Access and Refund policies against actual operations.
- Verify the connected Firebase login end to end, and bind D1, private R2, and the activated Razorpay account.
- Perform sandbox end-to-end checks in a restricted environment (the current
  production gate deliberately accepts only live-key configuration).
- Test real login, order creation, cancel/failure/pending/captured payment,
  callback/webhook retries, expiry, account isolation, refunds and restore.
- Review anti-abuse/rate limiting for login and order endpoints in Cloudflare.
- Add mobile OTP if verified mobile identity is required; assess SMS costs first.
- Confirm currency, gateway pricing, applicable tax treatment and checkout total.
- Update all "coming soon" copy/buttons and FAQs together; then mark the full book
  ready and explicitly enable sales. Merely configuring payment keys is insufficient.

## Watermark and protection limits

Purchased pages are returned as SVG images containing the private PNG and repeated
server-generated name/mobile/order watermarks. Responses are private and no-store.
The reader has no PDF download or print feature. This discourages casual sharing;
it does NOT provide DRM or prevent screenshots, screen recording or a determined
user extracting or modifying browser-delivered content. Do not advertise absolute
copy/download protection. Original PDFs are never sent to the browser.

## Checks

`npm run check` checks browser/server JavaScript syntax.
`npm test` covers payment/auth/access validation and closed-launch behaviour.
No external service credentials are required by these checks.

Useful official references:
- https://firebase.google.com/docs/auth/web/password-auth
- https://firebase.google.com/docs/auth/web/manage-users
- https://firebase.google.com/docs/auth/admin/verify-id-tokens
- https://developers.cloudflare.com/pages/functions/bindings/
- https://razorpay.com/docs/payments/payment-gateway/web-integration/standard/integration-steps/


## Reader corrections and publication information

The reader and book details link to `/corrections.html`. The reader passes its
current page and marks illustrative demo reports separately from book reports.
The form prepares a mailto draft addressed to codetoppers@gmail.com; readers must
send it themselves. A selectable/copyable draft is available if no email app opens.
No report is saved or sent by the website.

The page has a public, manually curated corrections list. Keep publication metadata
and release status up to date when the complete book is published. Use the assigned
digital ISBN only, and log checked corrections with an actual update date and
page/question reference. Do not publish customer details or unreviewed suggestions.


## Supplied 223-page edition (19 October 2026)

The owner supplied the complete PDF and DOCX. The public assets contain ONLY
the cover and 11 free PDF pages: contents (5), exam strategy (10–11), and complete Chapter 1 (14–21). These replace the old
illustrative reader demo. Source labels and manuscript claims have not been
independently audited by this deployment. No original PDF, Word file, full-page
set or upload ZIP belongs in the public repository.

`assets/book-data.js` holds the public edition/sample metadata. Full paid chapter
starts are in the private upload package's manifest and registration SQL. The
package is prepared using `scripts/prepare-book.py` and must be extracted before
uploading the `cbse10-maths-standard` directory to private R2. Register the actual
223 pages only after upload. Keep `is_ready=0` and SALES_OPEN false until tests pass.

Private upload and paid-reading end-to-end verification still require the owner's
Cloudflare account; a successful Pages deployment does not upload private R2
objects or run D1 SQL. The watermark footer is outside the original image area
so it does not cover the author/footer text on the supplied pages.


## Reader controls and local rough work

The reader uses a bounded viewport grid on mobile and desktop. At Fit page zoom,
horizontal pointer swipes turn pages; zooming enables panning instead. Reduced
motion preferences disable the turn effect. The reader toolbar has one correction
link; the public corrections page continues to include update information.

Left and right rough-work panels support pen/eraser strokes, undo and typed notes.
Their localStorage drafts are keyed by user, book and side; they are not sent to
D1 or R2 and do not sync across devices. A storage failure is shown in the pad.
Clearing browser data removes drafts. These tools never edit book content.
Credential failures show the same invalid-email/password message for missing
accounts and wrong passwords, both in the summary and next to the password field.


## Free Maths practice

`/practice.html` is a public Class 10 concept-practice area, separate from paid
reading entitlements. The initial original bank has 28 questions (two per chapter),
with mixed (14), full (28) and chapter (2) sessions. They are not labelled as PYQs.
The browser computes marks, attempted accuracy and a per-chapter sample snapshot;
no AI or diagnostic mastery claim is involved. Worked explanations are reviewed
with the question bank. Tests cover grading and selection invariants.

A timed session uses an absolute deadline and submits when it expires, including
after resuming. One draft/result is kept in localStorage when available; it is not
saved to the customer account or synced. This client-side practice bank is not a
secure examination service. Notebook-photo analysis is not connected in this
release: it needs a separately configured AI backend and private image handling.

## Restricted live checkout verification

Keep `SALES_OPEN=false`. Set encrypted `TEST_CHECKOUT_EMAIL` to exactly one
verified testing account and redeploy. Only that authenticated account sees
“Test live payment” and can create live orders while public sales remain closed.
All normal profile, readiness, price, payment signature, captured-payment and
existing-access checks still apply. This uses real live credentials and charges
real money (Rs.199 or Rs.149 with TOPPERS50), with an explicit confirmation.
No payment or access is simulated. Remove `TEST_CHECKOUT_EMAIL` and redeploy
after testing. Never replace the production credentials with test keys.
Use a verified account without an active entitlement; do not delete real purchases.

## Practice email preferences
New signup and first-profile forms preselect the optional practice-paper email checkbox. Users can untick it and edit their saved preference later. Existing profiles remain off unless explicitly changed. The signed-in profile API saves the preference by signed UID and email in `practice_email_preferences`, created idempotently for existing D1 installations; `schema.sql` and migration 0002 also include it. Older clients omitting the preference preserve its saved value.

This release collects preferences only: no email provider, send endpoint, scheduled sender, or automatic billing is configured. The UI labels alerts as coming soon. Before delivery launches, configure a verified sender, verified-recipient checks, unsubscribe links, one delivery per recipient/paper, and a quota-bound queue.

## Gmail sender setup
Owner instructions and copyable Apps Script: `/setup-gmail.html`. Create it under codetoppers@gmail.com. Run setupPracticeAlerts, privately copy its generated Script Property PRACTICE_MAILER_SECRET into the matching Cloudflare production secret, redeploy, then run startPracticeAlerts. This attempts one self-test and installs a 15-minute poller. No paid email provider or public Apps Script web app is used. Keep the project and its properties private.

Only Firebase-verified account emails are recorded as eligible on profile save/load. Opted-out accounts are excluded at claim time. Public POST unsubscribe requires an opaque account token; GET only confirms. The mailer endpoint requires its own 32+ character bearer secret and does not change checkout/auth policy. SQL tables are created idempotently. Each (paper id, email) has one delivery record; claim is a conditional update. Failed/reserved outcomes require review, never automatic requeue. D1 and Gmail sends cannot be an atomic transaction, so this intentionally favours avoiding duplicates over guaranteed delivery.

To publish a new paper alert, add its stable id, title, same-site `/practice...` path, and current Unix `publishedAt` seconds to `assets/practice-papers.js` in the same commit as the new paper. Leave old papers unchanged and never reuse an id for a different paper. The initial list is empty to avoid mailing existing practice content. Eligibility is limited to subscribers opted in and verified before publication. Google quota is checked before each claim; the script also caps attempts at 90/rolling 24 hours and 10/run. It leaves at least five recipients of Google quota unused. Queued emails remain pending for future runs if quota is exhausted. No mailing is active until the owner runs startPracticeAlerts.

## Free PDF downloads

`/downloads.html` lists free study PDFs from `assets/downloads-data.js` (subject
tabs, type tabs inside each subject, search, NEW badge for 30 days). Tabs and the admin
panel choices come from `DOWNLOAD_SUBJECTS` and `DOWNLOAD_CATEGORIES` in that file; a tab
shows only when it has a PDF. Shareable links: `/downloads.html#science/important-diagrams`. With an empty list it
shows a "coming soon" state. To add a PDF:

1. Small file (under ~20 MB): put it in `downloads/` with a lowercase-dashed name and set
   `file: '/downloads/<name>.pdf'`. Larger file: host it on Google Drive (anyone with
   the link) or similar and set `url` instead. Cloudflare Pages rejects files over 25 MiB.
2. Add an entry to `assets/downloads-data.js` (fields are documented at the top).
3. `npm test` checks every entry and that each same-site file exists and is under 25 MiB.

`.gitignore` blocks PDFs everywhere except `downloads/`. Everything in `downloads/` is
public: never put the paid book, its pages or other private files there.

## Maths + Science Revision Pack (₹99, paid PDF)

`/pack.html` and the pop-up on the home and Free PDFs pages sell two PDFs together without sign-in.
The small moving card is on every student page (`assets/nav.js` adds it); it hides while a test runs.
An open free PDF (`view.html`) shows a side banner for both packs instead of the Revision Batch one.
The pop-up, the PDF page's banner and the small moving card show both packs and open `/packs.html`, which has the offer countdown at its top; Razorpay opens only from the buy buttons on `/pack.html` and `/sst.html`.
Code: `functions/_lib/pack.js` (server), `assets/pack.js` (pop-up, checkout), `assets/pack-page.js`.

- The PDFs are private: upload both from `/admin.html` ("₹99 pack PDFs"). They go to the `BOOKS` R2
  bucket as `packs/revision-99-maths.pdf` and `packs/revision-99-science.pdf`. Never commit them. Uploading again replaces that file for all buyers.
- The pack goes on sale by itself once both PDFs, `DB`, `BOOKS` and live Razorpay keys exist. It does
  not depend on `SALES_OPEN`, which is only for the Maths book.
- Price and offer: change only `assets/pack-offer.js`. `till` is the last day of the offer (ends at midnight in India); to extend it,
  change that date. After it, the server charges `regular` and every page shows it by itself.
- The price is set on the server. `/api/pack/file` sends the PDF only for an order Razorpay reports as
  captured, with that order's random access key. Table `pack_orders` is created on first use.
- The existing webhook also handles pack orders; a full refund locks the PDF again.
- Payment: normal browsers get Razorpay's window (UPI apps on phones, QR code on computers). It does not open inside
  Instagram and Facebook, so there Buy first opens the page in the phone's browser (`intent://` on Android,
  `instagram://extbrowser` on iPhone, undocumented). `?buy=<key>` carries one order key across both browsers, so it can be paid only
  once. After the first try a "Pay here" button offers Razorpay's older hosted page. UPI app buttons cannot be added to it; it posts back to `/api/pack/return`.
- New phone: "Already paid?" asks for the Razorpay payment ID and the mobile number used to pay.
- A buyer can share a downloaded PDF. There is no watermark or DRM on this pack.

## SST Revision Pack, and both packs together

`/sst.html` sells the SST PDF alone (same price and offer as Maths + Science) or both packs together, with the same code as `/pack.html`, which also offers both packs together.

- `/packs.html` is the Revision Pack tab and the link to share: both packs as on the home page, each card opening its own buy page. For buyers the tab opens their own pack.
- Plans, files and the price of both packs: `assets/pack-plans.js`. After the offer each pack costs `regular`, and both cost twice that. Each order stores its plan in `pack_orders.pack_id`, and opens only that plan's PDFs.
- Upload the SST PDF from `/admin.html` (choose SST). It is stored as `packs/revision-99-sst.pdf`. Until then `/sst.html` says "coming soon" and the
  slides stay hidden; the Maths + Science sale does not change.
- `assets/pack-slides.js` draws the moving slides on the home and pack pages. They change every few seconds, can be swiped, and have a pause button.
- An SST buyer's pass is kept apart (`tb-sst-pass`), so buying SST never replaces a Maths + Science purchase. Both packs bought together open on both pages, and a buyer of one pack is never offered both.

## Social accounts

`assets/social.js` holds the list of accounts (one line each). `assets/nav.js` shows it in every page's footer and in any
`<div data-social></div>` (home has one beside Tarun Sir). The Facebook icon is ready; add its line once the page link is confirmed.

## Tabs at the top

Every public page has the same `.nav-links` row, written in its HTML and styled at the end of `assets/brand.css`.
To add or rename a tab, change it in all pages; `tests/nav.test.js` checks they match. `assets/nav.js` shows
"My Revision Pack" to buyers and scrolls the open tab into view on phones. `assets/promo.js` removes the batch tab once the boards start.

MCQ Tests and Maths practice share the MCQ Tests tab: `/tests.html` and `/practice.html` keep their own addresses and
show the same `.kind-switch` at the top. The home page opens with the two packs side by side (`.duo` in `assets/brand.css`) while their offer runs (`data-hero="pack"`);
`assets/pack.js` puts the book back (`data-hero="book"`) once `assets/pack-offer.js` says the offer is over.

Below the packs, home has one band for each thing the site offers (`assets/home.css`, `assets/home.js`). The PDF row and its count come from
`assets/downloads-data.js`, so a PDF added from `/admin.html` shows up there by itself. Parts marked `data-rise` slide in while scrolling.

The Revision Batch pop-up is off (`showPopup: false` in `assets/promo.js`); its fee and offer date are there too.

## Sign-in before a test

Starting or resuming an MCQ test or Maths practice asks for sign-in (`assets/test-login.js`), with the same Firebase project as My Books.
One email form signs in or makes the account. Google is hidden inside the Instagram and Facebook browsers, where Google blocks its sign-in.
Instagram itself cannot sign students in: Meta has no login for personal accounts. This is a doorstep, not a lock: questions are in public
files, and if Firebase cannot load or its free daily limit (3,000 people a day) is reached, the test opens without it.

## Reviews after a test

`assets/review.js` asks for stars and a few words on the results of MCQ Tests and Maths practice. A student can skip it, and is not
asked again for 30 days after sending one (1 day after Skip). `functions/_lib/reviews.js` saves them in the D1 table
`student_reviews`, made on first use. Only `/admin.html` lists them. **Nothing publishes a review by itself**: the owner picks the ones to show.

## Admin panel (owner only)

`/admin.html` lets the owner add a free PDF to `/downloads.html` from the browser:
choose the PDF, fill title / class / subject / type / description, press Upload.
The page makes the first-page preview itself (bundled pdf.js in `assets/vendor/pdfjs`),
and `/api/admin/pdf` commits the PDF, the preview and the new `assets/downloads-data.js`
entry to `main` in one commit. Cloudflare Pages then redeploys (about 1–2 minutes).
Free tiers only: no R2/KV. Max 25 MB per PDF (Pages limit).

Sign-in is Google through the existing Firebase login. The server only lets in
verified emails listed in `ADMIN_EMAILS`; with it unset, nobody gets in.

One-time setup (Cloudflare dashboard → Workers & Pages → toppers-book → Settings →
Variables and Secrets, Production):

1. `ADMIN_EMAILS` (Text): the owner Gmail address; several are comma separated.
2. `GITHUB_TOKEN` (Secret): a GitHub fine-grained token from
   https://github.com/settings/personal-access-tokens/new with Repository access
   "Only select repositories → Toppers-Book" and Permissions → Contents: Read and write.
   Nothing else. When it expires, make a new one and replace the secret.
3. Retry the latest deployment (or merge anything) so the variables apply.

## Brand
- Logo: Tarun's original circle logo, used exactly as supplied (`assets/brand/toppers-logo-256.png`, `favicon.ico`, `assets/brand/toppers-favicon-32.png` / `-192.png` / `-512.png`, `assets/brand/apple-touch-icon.png`). Do not redraw or recolour it.
- Colours: only the logo's own palette: yellow `#F9C45C`, orange `#ED5B2C`, teal `#63C2AC`, purple `#6458A4` (plus tints/shades of these).
- Fonts: Poppins (headings) and Inter (body), self-hosted in `assets/fonts/` (SIL OFL). The brand layer lives in `assets/brand.css`, loaded after each page's own stylesheet.
- Book intro (every page except setup-gmail, once per browser session): `assets/intro.js` + the intro block in `assets/brand.css`. The live page itself is shrunk onto the book's inside page and zoomed back, so it needs no screenshots; any new page just needs `<script src="/assets/intro.js"></script>` before `brand.css`.
