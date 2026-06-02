// shared-dto/scripts/validate-exports.ts
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { translateSpecifier } from './translate-specifier.js';
import { assertModuleLoads } from './assert-module-loads.js';

type ExportsValue = string | { types?: string; default?: string; import?: string; require?: never };
type ExportsMap = Record<string, ExportsValue>;

const scriptDir = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(scriptDir, '..');
const workspaceRoot = resolve(pkgRoot, '..');

const pkg = JSON.parse(readFileSync(join(pkgRoot, 'package.json'), 'utf8'));
const exportsMap: ExportsMap = (() => {
  const v: ExportsMap | undefined = pkg.exports;
  if (!v) {
    console.error('FAIL: shared-dto/package.json has no "exports" field');
    process.exit(1);
  }
  return v;
})();

const CONSUMER_DIRS = [
  'runner/src',
  'svc/src',
  'svc/test',
  'web/src',
  'token-svc/src',
  'token-svc-ui/src',
  'eval-svc/src',
  'eval-svc-ui/src',
];

function collectConsumerSpecifiers(): Set<string> {
  const found = new Set<string>();
  // Stop at any char that cannot legitimately appear in an npm package specifier:
  // quotes, whitespace, backtick, and prose punctuation. The character class is
  // passed to grep via the arg-vector (execFileSync), NOT through a shell, so we
  // don't have to escape backticks or angle brackets for bash. Trailing prose
  // punctuation is then stripped in JS below so docs like
  // "from `@kineticflux/shared-dto/foo`." don't masquerade as real imports.
  const pattern = "@kineticflux/shared-dto[^[:space:]'\"`,;:()<>{}|]*";
  for (const rel of CONSUMER_DIRS) {
    const full = join(workspaceRoot, rel);
    if (!existsSync(full)) continue;
    let out: string;
    try {
      out = execFileSync('grep', ['-rhoE', pattern, full], {
        encoding: 'utf8',
        maxBuffer: 100 * 1024 * 1024,
        stdio: ['ignore', 'pipe', 'ignore'],
      });
    } catch {
      // grep exits 1 when no matches found — treat as empty result.
      continue;
    }
    for (const raw of out.split('\n')) {
      let trimmed = raw.trim();
      // Strip trailing prose punctuation that can't end an npm specifier.
      trimmed = trimmed.replace(/[.,;:!?)\]}>/\s]+$/u, '');
      if (trimmed.startsWith('@kineticflux/shared-dto')) found.add(trimmed);
    }
  }
  return found;
}

function resolveAgainstExports(spec: string): { ok: true; file: string } | { ok: false; reason: string } {
  const ROOT = '@kineticflux/shared-dto';
  if (!spec.startsWith(ROOT)) return { ok: false, reason: 'not a shared-dto specifier' };
  const subpath = spec === ROOT ? '.' : '.' + spec.slice(ROOT.length);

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

const skipLoad = process.argv.includes('--no-load');

const raw = [...collectConsumerSpecifiers()].sort();
const failures: Array<{ raw: string; translated: string; reason: string }> = [];
const ok: Array<{ raw: string; translated: string; file: string }> = [];

for (const r of raw) {
  const t = translateSpecifier(r);
  const result = resolveAgainstExports(t);
  if (result.ok) {
    ok.push({ raw: r, translated: t, file: result.file });
  } else {
    failures.push({ raw: r, translated: t, reason: result.reason });
  }
}

// Phase 2: load-check — dynamically import each unique resolved .js file.
// Deduplicates so a file shared by many specifiers is only loaded once.
if (!skipLoad) {
  const seenFiles = new Map<string, string>(); // file -> first raw specifier that mapped to it
  for (const entry of ok) {
    if (!seenFiles.has(entry.file)) seenFiles.set(entry.file, entry.raw);
  }
  const loadFailures: Array<{ raw: string; translated: string; reason: string }> = [];
  for (const [file, origRaw] of seenFiles) {
    const reason = await assertModuleLoads(file);
    if (reason !== null) {
      const translated = translateSpecifier(origRaw);
      loadFailures.push({ raw: origRaw, translated, reason });
    }
  }
  failures.push(...loadFailures);
}

if (process.argv.includes('--json')) {
  console.log(JSON.stringify({ ok, failures }, null, 2));
} else {
  console.log(`Checked ${raw.length} unique specifiers across ${CONSUMER_DIRS.length} consumer dirs.`);
  if (!skipLoad) console.log(`Load-checked ${new Set(ok.map((e) => e.file)).size} unique .js files.`);
  for (const f of failures) {
    console.error(`FAIL: ${f.raw}`);
    console.error(`      → translated: ${f.translated}`);
    console.error(`      → ${f.reason}`);
  }
  console.log(`PASS: ${ok.length}  FAIL: ${failures.length}`);
}
process.exit(failures.length === 0 ? 0 : 1);
