// shared-dto/tests/exports-map-integrity.test.ts
//
// DTO-TEST-003/004, DTO-ARCH-001/002: validate:exports (the full consumer-specifier
// sweep) depends on sibling package checkouts that only exist in a developer's
// local workspace — it can never run meaningfully in a single-repo CI checkout
// (an empty CONSUMER_DIRS scan would report a vacuous PASS, which is exactly
// why validate-exports.ts now refuses to report PASS on 0 collected specifiers).
// The full sweep is enforced locally via the pre-push git hook instead (see
// .githooks/pre-push), where sibling checkouts genuinely exist.
//
// This test is the half of the exports-integrity gate that NEEDS no sibling
// checkout and so belongs in the ordinary jest suite that already runs on
// every push/PR: every entry in package.json's `exports` map must resolve to
// a real file that ships in the built dist/. It catches a renamed/moved file,
// a typo'd exports path, or a pattern whose target directory no longer exists —
// automatically, on every CI run, with no cross-repo checkout required.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgRoot = join(fileURLToPath(new URL('..', import.meta.url)));
const pkg = JSON.parse(readFileSync(join(pkgRoot, 'package.json'), 'utf8')) as {
  exports: Record<string, string | { types?: string; default?: string; import?: string }>;
};

function targetOf(value: string | { types?: string; default?: string; import?: string }): string | undefined {
  return typeof value === 'string' ? value : (value.default ?? value.import);
}

describe('package.json exports map integrity', () => {
  it('has an exports field', () => {
    expect(pkg.exports).toBeTruthy();
    expect(Object.keys(pkg.exports).length).toBeGreaterThan(0);
  });

  const exactEntries = Object.entries(pkg.exports).filter(([k]) => !k.endsWith('/*'));
  const patternEntries = Object.entries(pkg.exports).filter(([k]) => k.endsWith('/*'));

  it.each(exactEntries)('exact entry "%s" resolves to an existing dist file', (subpath, value) => {
    const target = targetOf(value);
    expect(target).toBeDefined();
    const file = join(pkgRoot, target!);
    expect(existsSync(file)).toBe(true);
  });

  it.each(patternEntries)(
    'pattern entry "%s" maps to a directory that ships at least one matching build output',
    (_pattern, value) => {
      const target = targetOf(value);
      expect(target).toBeDefined();
      // e.g. target "./dist/shared/enums/*.js" -> dir "dist/shared/enums", suffix ".js"
      const starIndex = target!.indexOf('*');
      expect(starIndex).toBeGreaterThan(-1);
      const dirPart = dirname(target!.slice(0, starIndex + 1));
      const suffix = target!.slice(starIndex + 1);
      const dir = join(pkgRoot, dirPart);
      expect(existsSync(dir)).toBe(true);
      const matching = readdirSync(dir, { recursive: true } as never).filter(
        (f) => typeof f === 'string' && f.endsWith(suffix),
      );
      expect(matching.length).toBeGreaterThan(0);
    },
  );
});
