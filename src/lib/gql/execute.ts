import 'server-only';

import type { TypedDocumentString } from '@/gql/graphql';
import { adminEndpoint } from '@/lib/env';
import { BACKEND_REFRESH_COOKIE } from '@/lib/auth/session';

/** The error shape the backend's GqlExceptionFilter produces. */
export interface GraphQLErrorShape {
  message: string;
  path?: (string | number)[];
  extensions?: { code?: string; [key: string]: unknown };
}

export interface ExecuteResult<TResult> {
  data?: TResult | null;
  errors?: GraphQLErrorShape[];
  /** Raw Set-Cookie headers from the backend - login and refresh both send one. */
  setCookie: string[];
  status: number;
}

export interface ExecuteOptions {
  accessToken?: string;
  /** Sent as `Cookie: shiva_rt=…`; only `refreshToken` needs it. */
  refreshToken?: string;
  signal?: AbortSignal;
}

/**
 * Executes one operation against the admin endpoint, from the Next server.
 *
 * Two headers here are not optional:
 *
 *   `apollo-require-preflight` — the admin endpoint runs with
 *   `csrfPrevention: true`, so Apollo rejects any request a plain HTML form
 *   could have forged. Without this header every call fails with a CSRF error
 *   that names neither CSRF nor this header.
 *
 *   `Cookie: shiva_rt=…` — the backend reads the refresh token from a cookie,
 *   not from an argument. We are not a browser, so we set it by hand.
 */
export function executeAdmin<TResult, TVariables>(
  document: TypedDocumentString<TResult, TVariables>,
  ...[variables, options]: TVariables extends Record<string, never>
    ? [variables?: undefined, options?: ExecuteOptions]
    : [variables: TVariables, options?: ExecuteOptions]
): Promise<ExecuteResult<TResult>> {
  return executeCore<TResult>(document.toString(), variables, options);
}

/**
 * The dynamic path, for the metadata-driven workspace's server prefetch.
 *
 * Same trade as `gqlRequestDynamic` on the client: a descriptor holds a
 * different document per object, so no single variadic tuple can describe the
 * call. The query still came from codegen and the server still validates the
 * variables; what is given up is compile-time checking that the two match.
 */
export function executeAdminDynamic<TResult = unknown>(
  document: { toString(): string },
  variables?: Record<string, unknown>,
  options?: ExecuteOptions
): Promise<ExecuteResult<TResult>> {
  return executeCore<TResult>(document.toString(), variables, options);
}

async function executeCore<TResult>(
  query: string,
  variables: unknown,
  options?: ExecuteOptions
): Promise<ExecuteResult<TResult>> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
    'apollo-require-preflight': 'true'
  };

  if (options?.accessToken) headers.Authorization = `Bearer ${options.accessToken}`;
  if (options?.refreshToken) {
    headers.Cookie = `${BACKEND_REFRESH_COOKIE}=${encodeURIComponent(options.refreshToken)}`;
  }

  const response = await fetch(adminEndpoint(), {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
    /** Never cache an authenticated response. */
    cache: 'no-store',
    signal: options?.signal
  });

  const setCookie =
    typeof response.headers.getSetCookie === 'function' ? response.headers.getSetCookie() : [];

  let body: { data?: TResult | null; errors?: GraphQLErrorShape[] } = {};

  try {
    body = (await response.json()) as typeof body;
  } catch {
    // A non-JSON body means the API is down or something in front of it
    // answered. Report it as a GraphQL error so every caller has one shape.
    return {
      errors: [
        {
          message: `The catalog API returned ${response.status} with a non-JSON body.`,
          extensions: { code: 'API_UNAVAILABLE' }
        }
      ],
      setCookie,
      status: response.status
    };
  }

  return { data: body.data, errors: body.errors, setCookie, status: response.status };
}

/** True when the backend is telling us the access token is missing or expired. */
export function isUnauthenticated(errors: GraphQLErrorShape[] | undefined): boolean {
  return (
    errors?.some(
      (error) =>
        error.extensions?.code === 'UNAUTHENTICATED' || error.extensions?.code === 'UNAUTHORIZED'
    ) ?? false
  );
}

/** The first message a human should see, or a generic fallback. */
export function firstErrorMessage(errors: GraphQLErrorShape[] | undefined): string {
  return errors?.[0]?.message ?? 'Something went wrong.';
}
