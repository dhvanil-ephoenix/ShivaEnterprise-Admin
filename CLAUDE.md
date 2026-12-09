# Admin Panel — Shiva Enterprise

Next.js 16 · React 19 · shadcn/ui on Base UI · Tailwind v4 · TanStack Query/Table/Form · pnpm

Project context and domain rules: `../CLAUDE.md`. The API this consumes: `../backend/CLAUDE.md`.
This file is about working *in this directory*.

Started from [`Kiranism/next-shadcn-dashboard-starter`](https://github.com/Kiranism/next-shadcn-dashboard-starter)
with Clerk and every demo removed. The starter's own conventions still apply and are
documented in `AGENTS.md` and `docs/` — read those for forms, themes and tables.

---

## Read this first — traps that fail silently

Every one of these cost real time here. None is visible from reading the code.

### 1. `src/proxy.ts` rejects route segment config — and breaks every API route

Next 16 renamed middleware to `proxy.ts` and it **always** runs on Node. Adding
`export const runtime = 'nodejs'` to it is not ignored and does not warn in dev: it breaks
the route manifest, so **every** route handler answers **404**. The 404s look like a routing
mistake and send you hunting in the wrong place.

```ts
export const runtime = 'nodejs';   // in proxy.ts: every /api/* route becomes 404
```

Only `pnpm build` reports the real cause:
`Route segment config is not allowed in Proxy file`. **Run a build whenever a route
inexplicably 404s.**

### 2. Refresh tokens: rotate in ONE place, and cache the result

The backend rotates the refresh token on every use and treats a replay as an attack —
presenting a spent token revokes the **whole session family**. There is no grace period.

Two consequences shape `src/lib/auth/refresh.ts`, and both were found by a failing test:

- **A refresh that cannot be persisted is worse than none.** Server Components cannot
  call `cookies().set()`, so rotating there spends a token that can never be saved; the next
  request replays it and signs the user out everywhere. Refresh happens **only in
  `src/proxy.ts`**, which is the one layer that sees every request, can set cookies, and can
  hand the new token downstream (via the `x-shiva-access-token` request header).
- **An in-flight guard alone is not enough.** A browser keeps sending the *old* cookie until
  it has processed the response replacing it, so a request arriving 20ms after a rotation
  still carries the spent token. `refreshSession` therefore caches the *result* for 30s keyed
  by the token that was spent. Deleting the entry on completion — the obvious implementation —
  fails exactly this case.

`pnpm test:session` covers both, including six concurrent requests on one spent token.

### 3. `logout` reads the refresh COOKIE, not the access token

`AuthResolver.logout` hashes the value of the `shiva_rt` cookie to find the session. Send only
a `Bearer` header and it takes its "no cookie, nothing to do" branch — and **returns `true`**.
So the panel reports a successful sign-out while the access token keeps working for up to
fifteen more minutes.

`src/app/api/auth/logout/route.ts` sends **both** credentials, and returns `revoked` so the
caller can tell a real revocation from a no-op.

### 4. Every request to the API needs `apollo-require-preflight: true`

The admin endpoint runs with `csrfPrevention: true`. Without that header Apollo rejects the
request with an error that mentions neither CSRF nor the header.

### 5. An empty `siteIds` means EVERY site, not none

The schema's convention (`SiteAccessGuard`). Reading it the obvious way hides the entire
catalog from every unrestricted administrator. `canAccessSite()` in `src/lib/permissions.ts`
gets this right — use it rather than checking the array yourself.

### 6. Codegen only emits its type import once a document exists

With `documentMode: 'string'`, `src/gql/graphql.ts` references `DocumentTypeDecoration` but
the import for it is written only when the project contains at least one `graphql()` document.
With none, typecheck fails with `Cannot find name 'DocumentTypeDecoration'`. Not a
misconfiguration — write a document.

### 7. `pnpm.onlyBuiltDependencies` in package.json is ignored

pnpm 11 moved it. The allowlist lives in `pnpm-workspace.yaml` as `allowBuilds`, exactly as in
`../backend`. Without it `sharp` never builds and Next silently serves unoptimised images.

### 8. `pnpm lint` does not pass on a clean checkout

The starter ships ~12 React-compiler errors of its own (`carousel.tsx`, `calendar.tsx`,
`use-mobile.ts`, `use-data-table.ts`, …). **That is the baseline, not something you broke.**
Check your own work with a scoped run:

```bash
npx oxlint src/lib src/features src/app src/proxy.ts
```

### 9. Tailwind's `@theme` import must sit ABOVE the `@custom-variant` rules

In `src/styles/globals.css`, `@import './theme.css'` has to be with the other
imports, before `@custom-variant`. Tailwind resolves `@theme` in an early pass; an
import that appears after another at-rule is processed too late for the theme
block inside it to register, and then **every** token utility - `border-border`,
`bg-background`, all of them - is an unknown class and the whole stylesheet fails
to compile. The page 500s with a CSS error that names the utility, not the import.

Related: the theme tokens are defined on `:root` **as well as** `[data-theme='shiva']`.
`@theme inline` needs them to exist unconditionally, and it means the app is still
styled if the attribute is ever missing.

### 10. `colours` and `assets` take no `sort` argument

Every other connection query accepts `sort: [SortInput!]`. Those two do not - even
though `ColourService` and `MediaService` both define a `sortableColumns` map, the
resolvers never exposed the argument. Their descriptors therefore declare
`sortable: []`, so no column header pretends to be clickable.

Codegen catches this: asking for an argument the schema does not have fails
`pnpm codegen` with the field name, rather than silently ignoring it at runtime.
**Run codegen after writing a document, not just at the end.**

### 11. NEVER pass a descriptor from a Server Component to a Client Component

`TypedDocumentString` extends `String`. React serialises props across the RSC
boundary, and a `String` subclass arrives as its **character indices** - so the
API receives `,q,u,e,r,y,...` and answers `Syntax Error: Unexpected Name "q"`,
which names nothing useful.

Client components take an **`objectKey: string`** and call `descriptorFor(key)`
themselves. `post()` in `src/lib/gql/client.ts` throws a named error if a query
is ever not a string, so this cannot be misdiagnosed again.

It hid for a long time because the server prefetch works fine, so a page looks
correct until the client issues its first request - "Load more", or any object
whose prefetch key did not match.

### 12. `curl` only proves the server path — use `pnpm test:client`

Every check in the round that shipped these bugs fetched pages with `curl`. That
exercises SSR and nothing else, so four client-side bugs passed verification.
`scripts/test-client-path.mjs` replays what the browser actually posts to
`/api/gql`, reading the documents out of the generated file rather than retyping
them.

### 13. Server and client must derive the query key identically

`resolveSort()` in `src/features/objects/sort.ts` exists because this logic was
written twice and the copies disagreed on the empty case - one returned
`undefined`, the other `[]`. Objects with a `defaultSort` matched by luck;
`colour`, which has none, missed the cache and refetched on every page load.
There is one copy now, and both sides call it.

### 14. A `*/` inside a comment ends the comment

`backend/src/modules/*/*.service.ts` written in a JSDoc block closes it at the
`*/`, and the rest of the comment is parsed as code. TypeScript then reports a
cascade of syntax errors twenty lines further down. Write the path without the
glob.

---

## Commands

```bash
pnpm install
cp .env.example .env.local            # then generate SESSION_SECRET
pnpm dev                              # port 3001 — already in the backend's CORS_ORIGINS

pnpm typecheck                        # must be clean
pnpm build                            # the only thing that reports proxy.ts config errors
pnpm codegen                          # regenerate from ../backend/schema/admin.schema.gql
pnpm codegen:watch
pnpm test                             # route guard — no sidebar link without a page
pnpm test:client                      # the CLIENT GraphQL path (see trap 12)
pnpm test:session                     # 25 checks against a running app + API
pnpm format
```

**The backend must be running** for anything real:

```bash
cd ../backend && docker compose up -d postgres && pnpm build && node dist/main   # :3000
```

Dev accounts in the local database (created with `pnpm cli user:create-admin`):

| Account | Role | Purpose |
|---|---|---|
| `dev-admin@shivaenterprise.in` / `DevAdminPassword-2026!` | super_admin | everyday testing |
| `dev-editor@shivaenterprise.in` / `DevEditorPassword-2026!` | editor | proving permissions actually bite |

Login is throttled to **10 per 15 minutes**, in memory. Testing trips it; restarting the API
clears it. (Note for the backend: `THROTTLE_AUTH_LIMIT` / `THROTTLE_AUTH_TTL_MS` are set in
`.env` but the resolver hardcodes the values, so that config is dead.)

---

## Architecture

### Session — a BFF, not a client-side token

The browser never holds a credential. It holds one opaque, encrypted, httpOnly cookie.

```
browser ──POST /api/auth/login──► Next handler ──► backend  login(input:)
                                                  ◄── accessToken (15 min)
                                                  ◄── Set-Cookie shiva_rt

Server Component ─┐
Client (TanStack) ─┴─► POST /api/gql ──► /graphql/admin   (Bearer attached server-side)
```

| File | Responsibility |
|---|---|
| `lib/auth/session.ts` | seal/unseal the cookie (AES-GCM via Web Crypto, works on both runtimes) |
| `lib/auth/refresh.ts` | rotation + single-flight + result cache. **Imported by `proxy.ts` only** |
| `lib/auth/token.ts` | `getAccessToken()` — header first, cookie as fallback |
| `lib/auth/current-user.ts` | `me` for Server Components, `cache()`-deduped |
| `proxy.ts` | route guard **and** the only refresher |
| `app/api/gql/route.ts` | the proxy. Attaches the token; never refreshes |

**The session cookie holds no profile.** Roles and permissions are re-read from the database
by the backend on every request so a demotion takes effect immediately — caching them would
undo that, and 70+ permission codes would blow the 4KB cookie limit anyway.

**`/api/gql` does not restrict which operations may be sent**, and should not: the panel needs
85 queries and 124 mutations, and an allowlist would be a second copy of the schema that
drifts. Authorisation lives where it is enforceable — the backend.

### Permissions shape the UI; they do not secure it

`lib/permissions.ts` mirrors `RolesGuard`: superadmin bypasses, roles are "any of",
permissions are "all of". Hiding a nav item is a courtesy — typing the URL still gets a clean
`FORBIDDEN` from the server. Keep the two in step or the panel will offer actions the API
refuses, which reads as a bug rather than as a permission.

### GraphQL

Types are generated from the SDL **file** (`../backend/schema/admin.schema.gql`), not by
introspection — so `pnpm codegen` works with nothing running. The backend writes that file on
boot, so **rebuild and boot the API after changing a resolver**, or codegen sees a stale schema.

Errors from the API are passed through verbatim. The backend writes messages an administrator
can act on — the spec validator's `attribute "No. of cylinder" is integer: 3.5 is not a whole
number` being the best of them. Do not replace them with generic text.

---

## Status

| Phase | State |
|---|---|
| 1 · Clone, strip Clerk and demos, pnpm, codegen | **Done** |
| 2 · BFF session, login, permission-filtered nav | **Done** — `pnpm test:session` 25/25 |
| 3 · Workspace shell, Twenty theme, inline-edit grid, record page | **Mostly done** — see below |
| 4 · Object descriptors | **Done** — 10 objects |
| 5 · Taxonomy tree · spec dictionary · variant specs | Not started |
| 6 · Media library · enquiry pipeline · dashboard | Not started |
| 7 · Settings, translations, polish | Not started |

**Phase 3 — done:** routes restructured to `/objects/[key]`; the Shiva theme
(13px, 32px rows, 4px radius, one accent) replacing the starter's ten skins; the
sidebar, Cmd+K and breadcrumbs all generated from `catalogObjects`; the cursor
grid with server prefetch, sortable headers and working inline editing; the
record page with fields, Notes, Timeline and Versions.

**Phase 3 — still to do:** the view bar (saved views + filter chips), favourites,
and drag-to-reorder. Row selection, bulk delete, create, delete and restore are
done.

**Every route now resolves.** `/taxonomy`, `/specs`, `/media`, `/enquiries` and
the five `/settings/*` pages render the shared list screen, each carrying a note
where a richer view is still planned. `src/features/objects/routes.spec.ts`
fails the build if a sidebar link ever points at a page that does not exist -
which is exactly how nine dead links shipped.

**Phase 4 — the ten objects:** `brand · model · variant · color · enquiry ·
redirect · admin_user` on the cursor grid, and `site · unit · role` in simple
mode (plain arrays, sorted client-side, because those queries take no arguments
at all). Each lists, searches, sorts, paginates, creates, edits inline,
soft-deletes and restores — where the API has the mutation for it.

**There is no mock data anywhere.** The starter's demo pages, its ten themes, its
static `nav-config.ts` and its `cleanup` script have all been deleted.

Two conventions worth keeping to:

- **The registry drives navigation.** Register an object in `catalog_object` and
  it appears in the sidebar and Cmd+K with no frontend change. If it has no
  descriptor yet, `/objects/{key}` says so plainly rather than 404ing - the gap
  is reported, not hidden.
- **An action is offered only if its mutation exists.** `unit` and `role` have
  create and nothing else; `enquiry` has no create; `asset` is created by upload.
  The descriptor lists only the real mutations, so the UI cannot show a button
  with nothing behind it.
