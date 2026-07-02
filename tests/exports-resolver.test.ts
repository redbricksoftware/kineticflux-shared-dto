// shared-dto/tests/exports-resolver.test.ts
//
// Unit tests for the extracted core of validate:exports — the pieces that
// were previously unexported top-level code in a script that ran side effects
// and process.exit() at import time (DTO-TEST-005), and which silently
// resolved translated specifiers instead of the raw ones a real Node
// resolver sees (DTO-ARCH-005/006, DTO-BUG-003).
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  checkSpecifier,
  collectConsumerSpecifiers,
  resolveAgainstExports,
  type ExportsMap,
} from '../scripts/exports-resolver.js';

const tmpRoot = join(fileURLToPath(new URL('..', import.meta.url)), 'tmp-test-modules', 'exports-resolver');

describe('resolveAgainstExports', () => {
  const pkgRoot = tmpRoot;

  beforeAll(() => {
    mkdirSync(join(pkgRoot, 'dist', 'shared', 'enums'), { recursive: true });
    writeFileSync(join(pkgRoot, 'dist', 'shared', 'enums', 'foo.enum.js'), 'export const FooENUM = {};\n');
    mkdirSync(join(pkgRoot, 'dist', 'runs'), { recursive: true });
    writeFileSync(join(pkgRoot, 'dist', 'runs', 'flow.entity.js'), 'export class Flow {}\n');
    writeFileSync(join(pkgRoot, 'dist', 'index.js'), 'export {};\n');
  });

  afterAll(() => {
    rmSync(tmpRoot, { recursive: true, force: true });
  });

  const exportsMap: ExportsMap = {
    '.': { default: './dist/index.js' },
    './runs/*': { default: './dist/runs/*.js' },
    './enums/*': { default: './dist/shared/enums/*.js' },
  };

  it('resolves an exact entry to an existing file', () => {
    const result = resolveAgainstExports(exportsMap, pkgRoot, '@kineticflux/shared-dto');
    expect(result).toEqual({ ok: true, file: join(pkgRoot, 'dist/index.js') });
  });

  it('resolves a pattern entry to an existing file', () => {
    const result = resolveAgainstExports(exportsMap, pkgRoot, '@kineticflux/shared-dto/runs/flow.entity');
    expect(result.ok).toBe(true);
    expect(result.ok && existsSync(result.file)).toBe(true);
  });

  it('fails when a pattern entry maps to a missing file', () => {
    const result = resolveAgainstExports(exportsMap, pkgRoot, '@kineticflux/shared-dto/runs/does-not-exist');
    expect(result).toEqual({ ok: false, reason: expect.stringContaining('missing file') });
  });

  it('fails when no exports entry covers the subpath', () => {
    const result = resolveAgainstExports(exportsMap, pkgRoot, '@kineticflux/shared-dto/nope/at-all');
    expect(result).toEqual({ ok: false, reason: 'no exports entry covers this specifier' });
  });

  it('fails a non-shared-dto specifier outright', () => {
    const result = resolveAgainstExports(exportsMap, pkgRoot, 'some-other-package/foo');
    expect(result).toEqual({ ok: false, reason: 'not a shared-dto specifier' });
  });
});

describe('checkSpecifier — raw-first resolution (DTO-ARCH-005/006, DTO-BUG-003)', () => {
  const pkgRoot = tmpRoot;

  beforeAll(() => {
    mkdirSync(join(pkgRoot, 'dist', 'shared', 'enums'), { recursive: true });
    writeFileSync(join(pkgRoot, 'dist', 'shared', 'enums', 'foo.enum.js'), 'export const FooENUM = {};\n');
  });

  afterAll(() => {
    rmSync(tmpRoot, { recursive: true, force: true });
  });

  const exportsMap: ExportsMap = {
    './enums/*': { default: './dist/shared/enums/*.js' },
  };

  it('passes a specifier that resolves directly, with no translation involved', () => {
    const result = checkSpecifier(exportsMap, pkgRoot, '@kineticflux/shared-dto/enums/foo.enum');
    expect(result).toEqual({ ok: true, raw: '@kineticflux/shared-dto/enums/foo.enum', file: expect.any(String) });
  });

  it('FAILS a stale /dist/... specifier even though its translated form would resolve', () => {
    // This is exactly the class of drift the tool exists to catch: a consumer
    // still importing the internal dist path directly. Before the fix, the
    // validator resolved only the translated form and reported this as PASS.
    const result = checkSpecifier(
      exportsMap,
      pkgRoot,
      '@kineticflux/shared-dto/dist/shared/enums/foo.enum.js',
    );
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.legacy).toBe(true);
      expect(result.translated).toBe('@kineticflux/shared-dto/enums/foo.enum');
      expect(result.reason).toContain('legacy/banned specifier form');
      expect(result.reason).toContain('@kineticflux/shared-dto/enums/foo.enum');
    }
  });

  it('FAILS a .js-suffixed subpath specifier even though stripping .js would resolve', () => {
    const result = checkSpecifier(exportsMap, pkgRoot, '@kineticflux/shared-dto/enums/foo.enum.js');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.legacy).toBe(true);
      expect(result.translated).toBe('@kineticflux/shared-dto/enums/foo.enum');
    }
  });

  it('reports a genuinely unresolvable specifier as non-legacy', () => {
    const result = checkSpecifier(exportsMap, pkgRoot, '@kineticflux/shared-dto/enums/never-existed.enum');
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.legacy).toBe(false);
    }
  });
});

describe('collectConsumerSpecifiers', () => {
  const consumerRoot = join(tmpRoot, 'consumer');

  beforeAll(() => {
    mkdirSync(consumerRoot, { recursive: true });
    writeFileSync(
      join(consumerRoot, 'real-import.ts'),
      [
        "import { FlowRun } from '@kineticflux/shared-dto/runs/flowRun.entity';",
        'import type { Foo } from "@kineticflux/shared-dto/enums/foo.enum";',
        "const x = await import('@kineticflux/shared-dto/utils/formatCost');",
      ].join('\n'),
    );
    writeFileSync(
      join(consumerRoot, 'comment-mention.ts'),
      [
        '/**',
        ' * See `@kineticflux/shared-dto/rateLimits` for the shape (JSDoc backtick mention —',
        ' * not a real import; must NOT be treated as a consumer specifier).',
        ' */',
        '// Re-export every token-svc DTO type from @kineticflux/shared-dto/token-svc/<file>.',
        "// public exports subpath (e.g. '@kineticflux/shared-dto/<feature>/<file>')",
        'export {};',
      ].join('\n'),
    );
  });

  afterAll(() => {
    rmSync(tmpRoot, { recursive: true, force: true });
  });

  it('collects specifiers only from real quoted import/require strings', () => {
    const found = collectConsumerSpecifiers(['consumer'], tmpRoot);
    expect(found).toEqual(
      new Set([
        '@kineticflux/shared-dto/runs/flowRun.entity',
        '@kineticflux/shared-dto/enums/foo.enum',
        '@kineticflux/shared-dto/utils/formatCost',
      ]),
    );
  });

  it('does NOT pick up a bare or backtick-quoted mention inside a comment', () => {
    const found = collectConsumerSpecifiers(['consumer'], tmpRoot);
    for (const spec of found) {
      expect(spec).not.toContain('rateLimits');
      expect(spec).not.toContain('token-svc/<file>');
    }
  });

  it('does NOT pick up a quoted template placeholder from a doc-comment example', () => {
    const found = collectConsumerSpecifiers(['consumer'], tmpRoot);
    for (const spec of found) {
      expect(spec).not.toContain('<feature>');
      expect(spec).not.toContain('<');
    }
  });

  it('returns an empty set for a consumer dir that does not exist', () => {
    const found = collectConsumerSpecifiers(['does-not-exist'], tmpRoot);
    expect(found.size).toBe(0);
  });
});
