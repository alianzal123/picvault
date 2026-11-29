# Dependency vulnerability notes

`npm audit` reports 40 vulnerabilities (2 moderate, 34 high, 4 critical),
all in devDependencies. Counts varied between 40 and 49 across runs.

## Production dependencies

- `npm audit --omit=dev`: found 0 vulnerabilities.

## Documented (not fixable by us)

- Findings (zod, lodash, @graphql-tools/utils, handlebars, immutable, glob,
  minimatch) are transitive dependencies of AWS Amplify Gen 2 backend build
  tooling (`@aws-amplify/backend`, `@aws-amplify/backend-cli`), listed under
  devDependencies. Several are bundled inside Amplify packages, so npm
  reports "It cannot be fixed automatically". They run only at build/deploy
  time and are not shipped to users' browsers.
- `npm audit fix` was run; the remaining fixes require upstream releases
  from AWS. We will update the Amplify packages when patched versions are
  published.
- `npm audit fix --force` was deliberately not used because it would
  install an older, breaking version of @aws-amplify/backend.
