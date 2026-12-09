import { graphql } from '@/gql';

/**
 * Session operations.
 *
 * These are the only documents executed from `src/lib/auth/*` rather than from a
 * component, because they run on the Next server and their result never reaches
 * the browser as a token - only as a profile.
 */

export const LoginDocument = graphql(`
  mutation Login($input: LoginInput!) {
    login(input: $input) {
      accessToken
      expiresIn
      user {
        ...SessionUser
      }
    }
  }
`);

/**
 * Rotates the refresh token and re-issues access.
 *
 * The backend rotates on EVERY use and detects reuse: replaying a spent token
 * revokes the whole session family. The proxy must therefore never run two of
 * these concurrently - see the single-flight guard in `src/lib/auth/refresh.ts`.
 */
export const RefreshTokenDocument = graphql(`
  mutation RefreshToken {
    refreshToken {
      accessToken
      expiresIn
      user {
        ...SessionUser
      }
    }
  }
`);

export const LogoutDocument = graphql(`
  mutation Logout {
    logout
  }
`);

export const LogoutAllDocument = graphql(`
  mutation LogoutAll {
    logoutAll
  }
`);

/**
 * The caller's live profile.
 *
 * Roles, permissions and site access are re-read from the database on every
 * request by the backend, so this is authoritative rather than a token claim - a
 * demotion takes effect immediately. The panel uses it to shape the UI; the
 * server still enforces.
 */
export const MeDocument = graphql(`
  query Me {
    me {
      ...SessionUser
    }
  }
`);

export const SessionUserFragment = graphql(`
  fragment SessionUser on AuthUser {
    id
    email
    fullName
    isSuperadmin
    roles
    permissions
    siteIds
  }
`);
