/**
 * Exercises the CLIENT path, which is where every bug in the last round lived.
 *
 *   node scripts/test-client-path.mjs
 *
 * The previous verification only ever fetched pages with `curl`, so it proved
 * the server path and nothing else. The grid's own queries — the ones the
 * browser issues to `/api/gql` — were broken the whole time and every check
 * passed. This replays exactly what the browser sends.
 *
 * Specifically it covers the two shapes that failed:
 *
 *   `colours`  — no default sort, so the client refetches immediately on mount
 *                rather than using the prefetch
 *   `variants` — page two, which only happens when someone presses Load more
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

/**
 * Pulls a document out of the generated file exactly as the browser has it.
 *
 * Reading the real artefact rather than retyping the query is the point: a
 * hand-written copy here would still pass while the generated one was broken.
 */
function documentNamed(name) {
  const source = readFileSync('src/gql/graphql.ts', 'utf8');
  const match = source.match(
    new RegExp(`export const ${name} = new TypedDocumentString\\(\`([\\s\\S]*?)\`\\)`)
  );

  if (!match) throw new Error(`${name} not found in src/gql/graphql.ts`);
  return match[1];
}

async function login() {
  const response = await fetch(`${BASE}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
    redirect: 'manual'
  });

  const body = await response.json();

  if (response.status !== 200) {
    console.error(
      /too many|throttl/i.test(JSON.stringify(body))
        ? '\n  Login is rate limited (10 per 15 min). Restart the API and re-run.\n'
        : `\n  Login failed with ${response.status}: ${JSON.stringify(body)}\n`
    );
    process.exit(2);
  }

  for (const header of response.headers.getSetCookie?.() ?? []) {
    const match = new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]*)`).exec(header);
    if (match?.[1]) return match[1];
  }

  throw new Error('no session cookie');
}

/** Exactly what `gqlRequestDynamic` posts. */
function gql(cookie, query, variables) {
  return fetch(`${BASE}/api/gql`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Cookie: `${COOKIE}=${cookie}` },
    body: JSON.stringify({ query, variables }),
    redirect: 'manual'
  }).then((response) => response.json());
}

console.log('\nClient GraphQL path\n');

const cookie = await login();

// -- colours: the query that failed on page load ------------------------------
{
  const body = await gql(cookie, documentNamed('ColoursDocument'), {
    first: 50,
    after: null,
    filter: undefined
  });

  const errors = JSON.stringify(body.errors ?? '');

  check('colours returns data', typeof body.data?.colours?.totalCount === 'number', errors);
  check(
    'colours is not a mangled document',
    !/Unexpected Name|Syntax Error/i.test(errors),
    errors.slice(0, 120)
  );
}

// -- variants page two: the query that failed on Load more --------------------
{
  const document = documentNamed('VariantsDocument');

  const first = await gql(cookie, document, {
    first: 2,
    after: null,
    sort: [{ field: 'name', direction: 'ASC' }]
  });

  const cursor = first.data?.variants?.pageInfo?.endCursor;
  check('variants page one returns a cursor', Boolean(cursor), JSON.stringify(first.errors ?? ''));

  if (cursor) {
    const second = await gql(cookie, document, {
      first: 2,
      after: cursor,
      sort: [{ field: 'name', direction: 'ASC' }]
    });

    const errors = JSON.stringify(second.errors ?? '');

    check('variants page two returns data', (second.data?.variants?.edges?.length ?? 0) > 0, errors);
    check(
      'paging is not a mangled document',
      !/Unexpected Name|Syntax Error/i.test(errors),
      errors.slice(0, 120)
    );

    const firstIds = new Set(first.data.variants.edges.map((edge) => edge.node.id));
    const secondIds = second.data?.variants?.edges?.map((edge) => edge.node.id) ?? [];

    check(
      'page two is different records, not page one again',
      secondIds.length > 0 && secondIds.every((id) => !firstIds.has(id))
    );
  }
}

// -- relations come back as objects, so the cell must not stringify them -------
{
  const body = await gql(cookie, documentNamed('ModelsDocument'), {
    first: 3,
    after: null,
    sort: [{ field: 'name', direction: 'ASC' }]
  });

  const node = body.data?.models?.edges?.[0]?.node;

  check('models return a nested brand object', typeof node?.brand === 'object' && node.brand !== null);
  check(
    'the brand has a name to render in the chip',
    typeof node?.brand?.name === 'string' && node.brand.name.length > 0,
    node?.brand?.name
  );
}

console.log(`\n${failures === 0 ? 'All checks passed.' : `${failures} check(s) failed.`}\n`);
process.exit(failures === 0 ? 0 : 1);
