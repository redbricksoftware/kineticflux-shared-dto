// shared-dto/scripts/translate-specifier.ts

const ROOT = '@kineticflux/shared-dto';

const SHARED_REMAPS: Array<[string, string]> = [
  // [old prefix after ROOT, new prefix after ROOT]
  ['/dist/shared/enums', '/enums'],
  ['/dist/shared/errors', '/errors'],
  ['/dist/shared/utils', '/utils'],
];

const BARE_DIRECTORY_INDEXES = new Set([
  '/enums',
  '/errors',
  '/utils',
  '/token-svc',
  '/rateLimits',
]);

export function translateSpecifier(spec: string): string {
  if (spec === ROOT) return spec;
  if (!spec.startsWith(ROOT)) return spec;

  let tail = spec.slice(ROOT.length); // starts with '/' or is ''

  // 1. Apply shared/<x> remaps first (more specific than /dist/<x>).
  for (const [from, to] of SHARED_REMAPS) {
    if (tail.startsWith(from + '/') || tail === from) {
      tail = to + tail.slice(from.length);
      break;
    }
  }

  // 2. Generic /dist/<x>/... → /<x>/...
  if (tail.startsWith('/dist/')) {
    tail = '/' + tail.slice('/dist/'.length);
  }

  // 3. Drop trailing .js (the exports map's `default` adds it back).
  if (tail.endsWith('.js')) {
    tail = tail.slice(0, -'.js'.length);
  }

  // 4. Bare-directory imports → /index.
  if (BARE_DIRECTORY_INDEXES.has(tail)) {
    tail = tail + '/index';
  }

  return ROOT + tail;
}
