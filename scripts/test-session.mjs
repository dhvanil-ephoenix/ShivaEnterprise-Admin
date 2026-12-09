/**
 * End-to-end check of the BFF session, against a running app + API.
 *
 *   node scripts/test-session.mjs
 *
 * Covers the things that are invisible in normal use and expensive to get wrong:
 * that no token reaches the browser, that a near-expired session refreshes
 * silently, and - the one that actually bit - that several requests still
 * holding the OLD cookie do not each replay the spent refresh token and trip the
 * backend's reuse detection.
 *
 * Requires ADMIN_URL (default http://localhost:3001) and a dev account.
 */
import { readFileSync } from 'node:fs';

const BASE = process.env.ADMIN_URL ?? 'http://localhost:3001';
const EMAIL = process.env.DEV_EMAIL ?? 'dev-admin@shivaenterprise.in';
const PASSWORD = process.env.DEV_PASSWORD ?? 'DevAdminPassword-2026!';
const COOKIE = 'shiva_admin_session';

let failures = 0;

function check(name, ok, detail = '') {
  console.log(`${ok ? '  ok  ' : '  FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
  if (!ok) failures += 1;
}

function readCookie(response) {
  const headers = response.headers.getSetCookie?.() ?? [];
  for (const header of headers) {
    const match = new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]*)`).exec(header);
    if (match?.[1]) return { value: match[1], header };
  }
  return null;
}

async function login(email = EMAIL, password = PASSWORD) {
  const response = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
    redirect: 'manual',
  });

  const body = await response.json();
  const cookie = readCookie(response);

  /**
   * Login is throttled to 10 per 15 minutes, in memory, and this suite spends
   * four of them. Running it twice in quick succession trips the limit - which
   * used to surface as a null dereference three checks later, sending the reader
   * after an imaginary cookie bug. Say what actually happened instead.
   *
   * Restarting the API clears the counter; nothing persists it.
   */
  if (response.status !== 200 && /too many|throttl/i.test(JSON.stringify(body))) {
    console.error(
      '\n  Login is rate limited (10 per 15 minutes) - this suite spends four.' +
        '\n  Restart the API to clear the in-memory counter, then re-run:' +
        '\n    cd ../backend && node dist/main\n',
    );
    process.exit(2);
  }

  if (!cookie) {
    console.error(`\n  Login failed with ${response.status}: ${JSON.stringify(body)}\n`);
    process.exit(2);
  }

  return { response, body, cookie };
}

function gql(cookieValue, query) {
  return fetch(`${BASE}/api/gql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: `${COOKIE}=${cookieValue}` },
    body: JSON.stringify({ query }),
    redirect: 'manual',
  });
}

// -- the same sealing the app uses, so a session can be aged deliberately ------

const secret = readFileSync('.env.local', 'utf8')
  .split('\n')
  .find((line) => line.startsWith('SESSION_SECRET='))
  ?.slice('SESSION_SECRET='.length)
  .trim();

async function cryptoKey() {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(secret));
  return crypto.subtle.importKey('raw', digest, { name: 'AES-GCM' }, false, ['encrypt', 'decrypt']);
}

async function unseal(value) {
  const packed = Buffer.from(value, 'base64url');
  const plaintext = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: packed.subarray(0, 12) },
    await cryptoKey(),
    packed.subarray(12),
  );
  return JSON.parse(new TextDecoder().decode(plaintext));
}

async function seal(session) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = new Uint8Array(
    await crypto.subtle.encrypt(
      { name: 'AES-GCM', iv },
      await cryptoKey(),
      new TextEncoder().encode(JSON.stringify(session)),
    ),
  );
  const out = new Uint8Array(iv.length + ciphertext.length);
  out.set(iv);
  out.set(ciphertext, iv.length);
  return Buffer.from(out).toString('base64url');
}

async function expire(cookieValue) {
  const session = await unseal(cookieValue);
  session.expiresAt = Date.now() - 1000;
  return { cookie: await seal(session), accessToken: session.accessToken };
}

// -- checks -------------------------------------------------------------------

console.log('\nBFF session\n');

{
  const { response, body, cookie } = await login();

  check('login succeeds', response.status === 200, `status ${response.status}`);
  check('a session cookie is set', Boolean(cookie));
  check('the cookie is httpOnly', /httponly/i.test(cookie?.header ?? ''));
  check('the cookie is SameSite=Lax', /samesite=lax/i.test(cookie?.header ?? ''));

  const serialised = JSON.stringify(body);
  check('the response carries a profile', Boolean(body.user?.email));
  check('the response carries NO access token', !/accessToken/i.test(serialised));
  check('the cookie value is opaque (no JWT)', !/eyJ[A-Za-z0-9_-]{10,}/.test(cookie?.value ?? ''));

  // -- the proxy ------------------------------------------------------------
  const me = await gql(cookie.value, '{ me { email } }');
  const meBody = await me.json();
  check('a query through the proxy succeeds', meBody.data?.me?.email === EMAIL);

  const brands = await gql(cookie.value, '{ brands(first: 3) { totalCount } }');
  const brandsBody = await brands.json();
  check('real catalog data comes back', typeof brandsBody.data?.brands?.totalCount === 'number');

  // -- silent refresh -------------------------------------------------------
  const aged = await expire(cookie.value);
  const refreshed = await gql(aged.cookie, '{ me { email } }');
  const refreshedBody = await refreshed.json();
  const rotatedCookie = readCookie(refreshed);

  check('a near-expired session still answers', refreshedBody.data?.me?.email === EMAIL);
  check('the session cookie is re-issued', Boolean(rotatedCookie));

  if (rotatedCookie) {
    const after = await unseal(rotatedCookie.value);
    check('the access token actually changed', after.accessToken !== aged.accessToken);
    check('the new expiry is in the future', after.expiresAt > Date.now());
  }
}

// -- the one that matters: concurrent requests on one spent token -------------
{
  const { cookie } = await login();
  const aged = await expire(cookie.value);

  // Every one of these carries the SAME old cookie, which is exactly what a
  // browser does: it keeps sending the old value until it has processed the
  // response that replaces it.
  const responses = await Promise.all(
    Array.from({ length: 6 }, () => gql(aged.cookie, '{ me { email } }')),
  );
  const bodies = await Promise.all(responses.map((response) => response.json()));

  const succeeded = bodies.filter((body) => body.data?.me?.email === EMAIL).length;
  const revoked = bodies.filter((body) =>
    /session has ended|reuse/i.test(JSON.stringify(body.errors ?? '')),
  ).length;

  check('6 concurrent requests all succeed', succeeded === 6, `${succeeded}/6 succeeded`);
  check('none triggered reuse detection', revoked === 0, `${revoked} revoked`);

  // Staggered: a request that arrives AFTER the rotation finished, still holding
  // the old cookie. This is the common case in a browser and the one an
  // in-flight-only guard misses.
  const late = await gql(aged.cookie, '{ me { email } }');
  const lateBody = await late.json();
  check('a late request with the old cookie still works', lateBody.data?.me?.email === EMAIL);
}

// -- logout is real, not just local -------------------------------------------
{
  const { cookie } = await login();
  const before = await gql(cookie.value, '{ me { email } }');
  check('session works before logout', (await before.json()).data?.me?.email === EMAIL);

  const out = await fetch(`${BASE}/api/auth/logout`, {
    method: 'POST',
    headers: { Cookie: `${COOKIE}=${cookie.value}` },
    redirect: 'manual',
  });
  const outBody = await out.json();
  check('logout succeeds', out.status === 200, `status ${out.status}`);
  check('the backend reports the session revoked', outBody.revoked === true);

  const cleared = (out.headers.getSetCookie?.() ?? []).some(
    (header) =>
      header.startsWith(`${COOKIE}=`) && /max-age=0|expires=thu, 01 jan 1970/i.test(header),
  );
  check('the session cookie is cleared', cleared);

  /**
   * The important half: replaying the OLD cookie must fail at the backend. A
   * JWT cannot be recalled, so if `logout` had not revoked the admin_session
   * row, that token would keep working for up to fifteen more minutes.
   */
  const replayed = await gql(cookie.value, '{ me { email } }');
  const replayedBody = await replayed.json();
  check(
    'the revoked session is refused by the API',
    replayedBody.data?.me?.email !== EMAIL,
    replayedBody.data?.me ? 'STILL WORKS' : 'refused',
  );
}

// -- permissions are enforced by the server, not merely hidden in the UI ------
{
  const editorEmail = process.env.DEV_EDITOR_EMAIL ?? 'dev-editor@shivaenterprise.in';
  const editorPassword = process.env.DEV_EDITOR_PASSWORD ?? 'DevEditorPassword-2026!';

  const { body, cookie } = await login(editorEmail, editorPassword);

  {
    check('editor is not a superadmin', body.user?.isSuperadmin === false);
    check(
      'editor holds no admin_user permission',
      !body.user?.permissions?.includes('admin_user.read'),
    );

    const allowed = await gql(cookie.value, '{ brands(first: 1) { totalCount } }');
    check(
      'editor CAN read brands',
      typeof (await allowed.json()).data?.brands?.totalCount === 'number',
    );

    const denied = await gql(cookie.value, '{ adminUsers(first: 1) { totalCount } }');
    const deniedBody = await denied.json();
    check(
      'editor CANNOT read users, enforced server-side',
      /forbidden|permission/i.test(JSON.stringify(deniedBody.errors ?? '')),
      String(deniedBody.errors?.[0]?.message ?? JSON.stringify(deniedBody.data)),
    );
  }
}

console.log(`\n${failures === 0 ? 'All checks passed.' : `${failures} check(s) failed.`}\n`);
process.exit(failures === 0 ? 0 : 1);
