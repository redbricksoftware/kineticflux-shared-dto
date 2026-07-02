// shared-dto/scripts/exports-resolver.ts
//
// Importable core of the validate:exports gate: resolving a consumer specifier
// against the package.json `exports` map, and collecting the specifiers real
// consumer packages actually import. Extracted from validate-exports.ts so both
// halves are unit-testable (the CLI script runs side effects + process.exit at
// import time, which makes it unusable as a test target).
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import { translateSpecifier } from './translate-specifier.js';

export type ExportsValue = string | { types?: string; default?: string; import?: string; require?: never };
export type ExportsMap = Record<string, ExportsValue>;

export const ROOT_SPECIFIER = '@kineticflux/shared-dto';

/** Every sibling package (+ its test dir, where one exists) that consumes shared-dto. */
export const CONSUMER_DIRS = [
  'runner/src',
  'runner/tests',
  'svc/src',
  'svc/test',
  'web/src',
  'token-svc/src',
  'token-svc/test',
  'token-svc-ui/src',
  'eval-svc/src',
  'eval-svc/test',
  'eval-svc-ui/src',
  'sse-gateway/src',
  'sse-gateway/test',
];

/**
 * Only match specifiers written inside a real quoted string — i.e. the syntax
 * TS/JS actually uses for import/export/require specifiers ('...' or "...").
 * This deliberately does NOT match a bare or backtick-quoted mention inside a
 * comment (e.g. a JSDoc note saying `@kineticflux/shared-dto/rateLimits`),
 * which would otherwise masquerade as a real (and possibly non-resolving)
 * specifier and false-fail the gate. `<` / `>` are also excluded from the body:
 * they can never appear in a real npm specifier, but DO show up in quoted
 * documentation placeholders (e.g. a comment example `'@kineticflux/shared-dto/<feature>/<file>'`)
 * that would otherwise be swept in as a bogus, permanently-unresolvable specifier.
 */
const QUOTED_SPECIFIER_PATTERN = `['"]${ROOT_SPECIFIER}[^'"<>]*['"]`;

export function collectConsumerSpecifiers(consumerDirs: string[], workspaceRoot: string): Set<string> {
  const found = new Set<string>();
  for (const rel of consumerDirs) {
    const full = join(workspaceRoot, rel);
    if (!existsSync(full)) continue;
    let out: string;
    try {
      out = execFileSync('grep', ['-rhoE', QUOTED_SPECIFIER_PATTERN, full], {
        encoding: 'utf8',
        maxBuffer: 100 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
    } catch {
      // grep exits 1 when no matches found — treat as empty result.
      continue;
    }
    for (const raw of out.split('\n')) {
      const trimmed = raw.trim();
      if (trimmed.length < 2) continue;
      // Strip the surrounding quote pair the pattern captured.
      const specifier = trimmed.slice(1, -1);
      if (specifier.startsWith(ROOT_SPECIFIER)) found.add(specifier);
    }
  }
  return found;
}

export function resolveAgainstExports(
  exportsMap: ExportsMap,
  pkgRoot: string,
  spec: string,
): { ok: true; file: string } | { ok: false; reason: string } {
  if (!spec.startsWith(ROOT_SPECIFIER)) return { ok: false, reason: 'not a shared-dto specifier' };
  const subpath = spec === ROOT_SPECIFIER ? '.' : '.' + spec.slice(ROOT_SPECIFIER.length);

  // Exact match
  if (exportsMap[subpath]) {
    const v = exportsMap[subpath];
    const target = typeof v === 'string' ? v : (v.default ?? v.import);
    if (!target) return { ok: false, reason: `exact entry "${subpath}" has no default/import` };
    const file = join(pkgRoot, target);
    return existsSync(file)
      ? { ok: true, file }
      : { ok: false, reason: `exact entry maps to missing file ${target}` };
  }

  // Pattern match
  for (const [pattern, value] of Object.entries(exportsMap)) {
    if (!pattern.endsWith('/*')) continue;
    const prefix = pattern.slice(0, -1); // "./enums/"
    if (!subpath.startsWith(prefix)) continue;
    const rest = subpath.slice(prefix.length);
    const target = typeof value === 'string' ? value : (value.default ?? value.import);
    if (!target) return { ok: false, reason: `pattern "${pattern}" has no default/import` };
    const filled = target.replace('*', rest);
    const file = join(pkgRoot, filled);
    if (!existsSync(file)) {
      return { ok: false, reason: `pattern "${pattern}" maps to missing file ${filled}` };
    }
    return { ok: true, file };
  }
  return { ok: false, reason: 'no exports entry covers this specifier' };
}

export type SpecifierCheckResult =
  | { ok: true; raw: string; file: string }
  | { ok: false; raw: string; translated: string; reason: string; legacy: boolean };

/**
 * Checks a raw consumer specifier the way Node's real ESM resolver would: the
 * RAW specifier must resolve on its own. translateSpecifier() exists only to
 * suggest what a broken specifier SHOULD look like — it is never allowed to
 * launder a raw specifier into a false PASS. If the raw form fails but the
 * translated form would resolve, that is reported as a "legacy specifier"
 * failure (with the suggested rewrite), not a pass.
 */
export function checkSpecifier(exportsMap: ExportsMap, pkgRoot: string, raw: string): SpecifierCheckResult {
  const direct = resolveAgainstExports(exportsMap, pkgRoot, raw);
  if (direct.ok) return { ok: true, raw, file: direct.file };

  const translated = translateSpecifier(raw);
  if (translated !== raw) {
    const viaTranslated = resolveAgainstExports(exportsMap, pkgRoot, translated);
    if (viaTranslated.ok) {
      return {
        ok: false,
        raw,
        translated,
        reason: `legacy/banned specifier form — rewrite to "${translated}"`,
        legacy: true,
      };
    }
  }
  return { ok: false, raw, translated, reason: direct.reason, legacy: false };
}
