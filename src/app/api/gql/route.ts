import { NextResponse } from 'next/server';

import { adminEndpoint } from '@/lib/env';
import { getAccessToken } from '@/lib/auth/token';
import type { GraphQLErrorShape } from '@/lib/gql/execute';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

interface GraphQLRequestBody {
  query?: unknown;
  variables?: unknown;
  operationName?: unknown;
}

interface GraphQLResponseBody {
  data?: unknown;
  errors?: GraphQLErrorShape[];
}

/**
 * The one door between the browser and the catalog API.
 *
 * The browser posts an ordinary GraphQL request here; this handler attaches the
 * access token and forwards it. Three things are worth being explicit about.
 *
 * IT DOES NOT REFRESH. Middleware has already done that, and it is the only
 * layer that can - see `src/lib/auth/refresh.ts`. Rotating here as well would
 * give the two an unsynchronised copy of the single-flight guard, and a lost
 * race would replay a spent token and revoke every session the user has.
 *
 * IT DOES NOT RESTRICT WHICH OPERATIONS may be sent, and cannot usefully: the
 * panel needs 85 queries and 124 mutations, and an allowlist would be a second
 * copy of the schema that drifts out of step with the first. Authorisation stays
 * where it is enforceable - the backend re-reads roles and permissions from the
 * database on every request. This proxy grants the browser exactly the access
 * the signed-in user already has, and nothing beyond it.
 *
 * IT DOES OWN THE TOKEN. Nothing here is serialised into the response, so an XSS
 * on the panel can act as the user for as long as the page is open - as it could
 * with any session - but cannot lift a credential and use it elsewhere, later.
 */
export async function POST(request: Request) {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return NextResponse.json(
      { errors: [{ message: 'Not signed in.', extensions: { code: 'UNAUTHENTICATED' } }] },
      { status: 401 }
    );
  }

  const body = (await request.json().catch(() => null)) as GraphQLRequestBody | null;

  if (!body || typeof body.query !== 'string') {
    return NextResponse.json(
      {
        errors: [
          { message: 'Expected a GraphQL request body.', extensions: { code: 'BAD_REQUEST' } }
        ]
      },
      { status: 400 }
    );
  }

  try {
    const response = await fetch(adminEndpoint(), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: `Bearer ${accessToken}`,
        /** The admin endpoint runs csrfPrevention: true; without this it 400s. */
        'apollo-require-preflight': 'true'
      },
      body: JSON.stringify({
        query: body.query,
        variables: body.variables,
        operationName: body.operationName
      }),
      cache: 'no-store'
    });

    /**
     * The GraphQL body is returned verbatim, errors included. Field errors
     * belong to the caller: the backend writes messages an administrator can act
     * on - the spec validator's `attribute "No. of cylinder" is integer: 3.5 is
     * not a whole number` being the best of them - and rewriting them here would
     * throw that away.
     */
    const payload = (await response.json()) as GraphQLResponseBody;
    return NextResponse.json(payload, { status: response.ok ? 200 : response.status });
  } catch {
    return NextResponse.json(
      {
        errors: [
          { message: 'The catalog API is unreachable.', extensions: { code: 'API_UNAVAILABLE' } }
        ]
      },
      { status: 503 }
    );
  }
}
