import type { CodegenConfig } from '@graphql-codegen/cli';

/**
 * Types are generated from the backend's SDL FILE, not from a running server.
 *
 * The backend writes `schema/admin.schema.gql` on boot (code-first schema, see
 * `backend/src/graphql/admin/admin-graphql.module.ts`), so the file is the same
 * artefact the server serves. Reading the file rather than introspecting means
 * `pnpm codegen` works with nothing running, and it fails loudly if someone
 * changed a resolver without rebuilding.
 *
 * The public endpoint is deliberately NOT generated here. The admin panel has no
 * business calling it, and its single mutation (`submitEnquiry`) belongs to the
 * public websites.
 */
const config: CodegenConfig = {
  schema: '../backend/schema/admin.schema.gql',
  documents: ['src/**/*.{ts,tsx}', '!src/gql/**/*'],
  ignoreNoDocuments: true,

  generates: {
    './src/gql/': {
      preset: 'client',
      config: {
        /**
         * Documents come out as `TypedDocumentString`, not as parsed ASTs. That
         * keeps the `graphql` runtime out of the browser bundle entirely - it
         * stays a devDependency - and our fetcher only ever needs the string.
         */
        documentMode: 'string',

        /** citext, ltree and friends already arrive as strings over the wire. */
        scalars: {
          DateTime: 'string',
          UUID: 'string',
          EmailAddress: 'string',
          URL: 'string',
          HexColorCode: 'string',
          JSONObject: 'Record<string, unknown>',
          PositiveInt: 'number',
          NonNegativeInt: 'number'
        },

        /**
         * Enum values as a const union rather than a TS enum: they cross the
         * server boundary as plain strings, and a TS enum would force an import
         * at every call site just to name one.
         */
        enumsAsTypes: true,
        useTypeImports: true,
        skipTypename: true,
        avoidOptionals: {
          field: true,
          inputValue: false,
          object: false,
          defaultValue: false
        }
      },
      presetConfig: {
        fragmentMasking: false
      }
    }
  },

  hooks: {
    afterAllFileWrite: ['oxfmt --write']
  }
};

export default config;
