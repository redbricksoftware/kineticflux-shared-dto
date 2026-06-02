// shared-dto/scripts/assert-module-loads.ts
import { pathToFileURL } from 'node:url';

/**
 * Dynamically import a resolved .js file and assert it loads without throwing.
 * This catches the class of bug where a file exists on disk but cannot actually
 * be imported — e.g. a CJS module that references `require` in an ESM context,
 * a syntax error in the compiled output, or a missing transitive import.
 *
 * Note: type-only files compile to `export {}` and load fine (empty namespace
 * is correct for them). We intentionally do NOT assert non-empty exports because
 * that would flag every types-only file.
 *
 * Returns null on success, or a reason string on failure.
 */
export async function assertModuleLoads(file: string): Promise<string | null> {
  // Only check JS files; .d.ts and declaration-only files aren't loadable modules.
  if (!file.endsWith('.js')) return null;
  const url = pathToFileURL(file).href;
  try {
    await import(url);
  } catch (err) {
    return `dynamic import failed: ${err instanceof Error ? err.message : String(err)}`;
  }
  return null;
}
