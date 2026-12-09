import type { TypedDocumentString } from '@/gql/graphql';

/**
 * The browser's GraphQL client.
 *
 * It talks to `/api/gql` on this origin, never to the catalog API - so there is
 * no CORS to configure, no token in JavaScript, and the API address stays a
 * server-side secret.
 */

export class GraphQLRequestError extends Error {
  readonly code: string;
  readonly errors: { message: string; extensions?: { code?: string } }[];

  constructor(errors: { message: string; extensions?: { code?: string } }[]) {
    super(errors[0]?.message ?? 'Request failed');
    this.name = 'GraphQLRequestError';
    this.errors = errors;
    this.code = errors[0]?.extensions?.code ?? 'INTERNAL';
  }

  /** The session ended; the shell redirects to /login rather than retrying. */
  get isUnauthenticated(): boolean {
    return this.code === 'UNAUTHENTICATED';
  }

  get isForbidden(): boolean {
    return this.code === 'FORBIDDEN';
  }
}

/** The one place a request is actually made. Both wrappers below go through it. */
async function post<TResult>(query: string, variables: unknown): Promise<TResult> {
  /**
   * Guard, not paranoia - this exact failure already happened once.
   *
   * `TypedDocumentString` extends `String`, so passing a descriptor from a
   * Server Component to a Client Component makes React serialise its documents
   * as their character indices. The API then receives `,q,u,e,r,y,...` and
   * answers `Syntax Error: Unexpected Name "q"`, which says nothing at all about
   * where the problem is. Failing here names the cause instead.
   */
  if (typeof query !== 'string') {
    throw new Error(
      'GraphQL document is not a string. A TypedDocumentString was probably passed from a ' +
        'Server Component to a Client Component, which serialises it to characters. ' +
        'Pass the objectKey and look the descriptor up on the client instead.'
    );
  }

  const response = await fetch('/api/gql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables })
  });

  const body = (await response.json().catch(() => null)) as {
    data?: TResult;
    errors?: { message: string; extensions?: { code?: string } }[];
  } | null;

  if (!body) {
    throw new GraphQLRequestError([
      { message: 'The server returned an unreadable response.', extensions: { code: 'INTERNAL' } }
    ]);
  }

  /**
   * Errors are thrown, not returned, so TanStack Query treats them as failures
   * and an optimistic update rolls back. A partial response - `data` present
   * alongside `errors` - still throws: showing half a record silently is worse
   * than showing the error.
   */
  if (body.errors?.length) throw new GraphQLRequestError(body.errors);

  if (body.data === undefined || body.data === null) {
    throw new GraphQLRequestError([
      { message: 'The server returned no data.', extensions: { code: 'INTERNAL' } }
    ]);
  }

  return body.data;
}

/**
 * The everyday client: variables are checked against the document.
 *
 * Use this wherever the call site knows which query it is making - which is
 * everywhere except the metadata-driven record workspace.
 */
export function gqlRequest<TResult, TVariables>(
  document: TypedDocumentString<TResult, TVariables>,
  ...[variables]: TVariables extends Record<string, never>
    ? [variables?: undefined]
    : [variables: TVariables]
): Promise<TResult> {
  return post<TResult>(document.toString(), variables);
}

/**
 * The dynamic path, for the record workspace.
 *
 * `gqlRequest` ties variables to the document through a conditional tuple, which
 * is exactly right at a hand-written call site. The workspace cannot use it: a
 * descriptor holds a *different* document per object, so where the call is made
 * the document is only known to be "one of many", and no single tuple satisfies
 * all of them.
 *
 * Still guaranteed: codegen produced the document, so the query matches the
 * schema, and the server validates the variables. Given up: compile-time
 * checking that these variables match this document. The descriptor is what
 * keeps those in step - which is why descriptors are small, declarative, and
 * reviewed as a unit.
 *
 * Use `gqlRequest` everywhere else.
 */
export function gqlRequestDynamic<TResult = unknown>(
  document: { toString(): string },
  variables?: Record<string, unknown>
): Promise<TResult> {
  return post<TResult>(document.toString(), variables);
}
