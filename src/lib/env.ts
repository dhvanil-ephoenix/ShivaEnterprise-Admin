import 'server-only';

import { z } from 'zod';

/**
 * Server-side configuration, validated once at first use.
 *
 * Every value here is server-only. None of them carries a `NEXT_PUBLIC_` prefix,
 * which is what keeps the API address and the session secret out of the client
 * bundle - and the `server-only` import above turns an accidental client import
 * into a build error rather than a leak.
 *
 * The app refuses to start on a bad value rather than failing later with a
 * confusing 500, mirroring `backend/src/config/env.schema.ts`.
 */
const schema = z.object({
  /**
   * Reachable from the Next server, not from the browser. In production this can
   * be a private address - the browser only ever talks to /api/gql.
   */
  CATALOG_API_URL: z.string().url().default('http://localhost:3000'),

  /**
   * Encrypts the session cookie. Separate from the backend's JWT secret: this
   * app is a client of the API, not a second copy of it.
   */
  SESSION_SECRET: z.string().min(32, 'SESSION_SECRET must be at least 32 characters'),

  SESSION_COOKIE_SECURE: z
    .enum(['true', 'false'])
    .default('false')
    .transform((value) => value === 'true')
});

let cached: z.infer<typeof schema> | undefined;

export function env(): z.infer<typeof schema> {
  if (cached) return cached;

  const parsed = schema.safeParse(process.env);

  if (!parsed.success) {
    const problems = parsed.error.issues
      .map((issue) => `  ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');

    throw new Error(
      `Invalid environment.\n${problems}\n\nCopy .env.example to .env.local and fill it in.`
    );
  }

  cached = parsed.data;
  return cached;
}

/** The admin GraphQL endpoint. The public one is deliberately never called from here. */
export function adminEndpoint(): string {
  return `${env().CATALOG_API_URL.replace(/\/$/, '')}/graphql/admin`;
}
