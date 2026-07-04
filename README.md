# @kineticflux/shared-dto

Shared TypeScript DTOs, TypeORM entities, and enums for the kineticflux iPaaS (runner, svc, web, token-svc, eval-svc, sse-gateway, token-svc-ui, eval-svc-ui).

Consumed via `github:redbricksoftware/kineticflux-shared-dto` (never `file:`). `dist/` is committed and must be rebuilt + pushed with every source change (`npm run check:dist` guards this).

## Dependency contract (WEB-DEP-001/003)

The backend frameworks this package's decorators come from — `@nestjs/swagger`, `typeorm`, `class-validator`, `class-transformer`, `reflect-metadata` — are **optional peerDependencies**, NOT regular dependencies. This is deliberate: browser consumers (web, token-svc-ui, eval-svc-ui) and lean services (sse-gateway) import only decorator-free subpaths (enums, errors, utils, network, run-events) or `import type`, so their install trees must not carry the NestJS/TypeORM backend stack. Do not move these back to `dependencies` — that puts the entire backend framework (including every optional DB driver) into a browser SPA's supply chain.

What each consumer must do:

- **Loads decorated files at runtime** (root barrel or entity/DTO value imports) → declare the peers it exercises as its own direct `dependencies`. svc, token-svc, eval-svc declare all five; runner declares them too (its root-barrel import executes every decorated DTO module).
- **Type-only / enum subpath consumers** (web, token-svc-ui, eval-svc-ui, sse-gateway) → declare nothing. Type-only imports are erased at build time; enum/util subpaths have no framework imports.

This package itself builds and tests against the frameworks via `devDependencies`.

## Scripts

- `npm run build` / `buildProd` — tsc to `dist/`
- `npm test` — jest (native ESM, `--experimental-vm-modules`)
- `npm run validate:exports` — confirms every consumer import specifier resolves (run after changing `exports`)
- `npm run check:dist` — fails if committed `dist/` drifts from a fresh build
