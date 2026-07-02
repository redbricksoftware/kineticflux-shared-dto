// shared-dto/scripts/validate-exports.ts
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertModuleLoads } from './assert-module-loads.js';
import {
  CONSUMER_DIRS,
  checkSpecifier,
  collectConsumerSpecifiers,
  type ExportsMap,
} from './exports-resolver.js';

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

const skipLoad = process.argv.includes('--no-load');

const raw = [...collectConsumerSpecifiers(CONSUMER_DIRS, workspaceRoot)].sort();
if (raw.length === 0) {
  console.error(
    'FAIL: 0 shared-dto specifiers found across all CONSUMER_DIRS — sibling checkouts are ' +
      'missing or the collector regressed. Refusing to report a vacuous PASS.',
  );
  process.exit(1);
}

const failures: Array<{ raw: string; translated?: string; reason: string }> = [];
const ok: Array<{ raw: string; file: string }> = [];

for (const r of raw) {
  const result = checkSpecifier(exportsMap, pkgRoot, r);
  if (result.ok) {
    ok.push({ raw: result.raw, file: result.file });
  } else {
    failures.push({ raw: result.raw, translated: result.translated, reason: result.reason });
  }
}

// Phase 2: load-check — dynamically import each unique resolved .js file.
// Deduplicates so a file shared by many specifiers is only loaded once.
if (!skipLoad) {
  const seenFiles = new Map<string, string>(); // file -> first raw specifier that mapped to it
  for (const entry of ok) {
    if (!seenFiles.has(entry.file)) seenFiles.set(entry.file, entry.raw);
  }
  const loadFailures: Array<{ raw: string; reason: string }> = [];
  for (const [file, origRaw] of seenFiles) {
    const reason = await assertModuleLoads(file);
    if (reason !== null) {
      loadFailures.push({ raw: origRaw, reason });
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
    if (f.translated && f.translated !== f.raw) console.error(`      → suggested: ${f.translated}`);
    console.error(`      → ${f.reason}`);
  }
  console.log(`PASS: ${ok.length}  FAIL: ${failures.length}`);
}
process.exit(failures.length === 0 ? 0 : 1);
