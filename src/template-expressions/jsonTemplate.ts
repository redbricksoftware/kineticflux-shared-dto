import type { Segment } from './grammar.js';

/**
 * Is a DATA input with variables meant as JSON, or as text? The engine and the publish
 * check use this one function, so that a flow that may be published also runs.
 *
 * It is JSON when the author's own text begins with `{` or `[`, a JSON token (or a
 * variable) follows, and only white space comes after the closing bracket. A bracket
 * that is never closed is a mistake in JSON. When that does not fit and there are
 * several lines, it is NDJSON if every line that is not empty is JSON by itself.
 * Everything else is text: `[INFO] {{x}}`, `[{{title}}]({{url}})`, `[section]`.
 */
export interface JsonTemplate {
  readonly kind: 'json' | 'ndjson' | 'text';
  /** What is wrong with the JSON whatever its variables hold. Never set for text. */
  readonly error?: string;
  /** Per segment: is it a variable between quotes? Any other one in JSON must hold one JSON value. */
  readonly isQuoted: readonly boolean[];
}

/** One line, or the whole template: pieces of text, with `undefined` for a variable. */
type Pieces = readonly (string | undefined)[];

export function readJsonTemplate(segments: readonly Segment[]): JsonTemplate {
  const pieces: Pieces = segments.map((s) => (s.kind === 'literal' ? s.text : undefined));
  const isQuoted = quotedVariables(pieces);
  if (isMeantAsJson(pieces)) return { kind: 'json', ...errorOf([pieces]), isQuoted };
  const lines = linesOf(pieces);
  if (lines.length > 1 && lines.every(isMeantAsJson)) return { kind: 'ndjson', ...errorOf(lines), isQuoted };
  return { kind: 'text', isQuoted };
}

/** A JSON token after `{`, or after `[`: up to where the token could end. */
const AFTER_BRACE = /^\s*["}]/;
const AFTER_BRACKET = /^\s*(?:["{[\]]|(?:-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)(?=[\s,\]]|$))/;

function isMeantAsJson(pieces: Pieces): boolean {
  const start = pieces.findIndex((p) => p === undefined || p.trim() !== '');
  const text = pieces[start]?.trimStart();
  const open = text?.[0];
  if (text === undefined || (open !== '{' && open !== '[')) return false;
  const rest = text.slice(1);
  if (rest.trim() === '' && start + 1 < pieces.length) {
    // A variable comes first. In an object it can only be a key.
    if (open === '{' && !/^\s*:/.test(pieces[start + 2] ?? '')) return false;
  } else if (!(open === '{' ? AFTER_BRACE : AFTER_BRACKET).test(rest)) return false;
  return !hasMoreAfterClosing(pieces.slice(start));
}

function hasMoreAfterClosing(pieces: Pieces): boolean {
  let depth = 0;
  let closed = false;
  const scan = new QuoteScan();
  for (const piece of pieces) {
    if (piece === undefined) {
      if (closed) return true;
      scan.variable();
      continue;
    }
    for (const ch of piece) {
      if (closed) {
        if (ch.trim() !== '') return true;
        continue;
      }
      if (scan.next(ch)) continue;
      if (ch === '{' || ch === '[') depth++;
      else if (ch === '}' || ch === ']') closed = --depth === 0;
    }
  }
  return false;
}

/** Follows the quotes of JSON in the author's text. */
class QuoteScan {
  inString = false;
  private escaped = false;

  /** Is the character in a string, or a quote around one? */
  next(ch: string): boolean {
    if (this.escaped) this.escaped = false;
    else if (ch === '"') {
      this.inString = !this.inString;
      return true;
    } else if (this.inString && ch === '\\') this.escaped = true;
    return this.inString;
  }

  /** A backslash belongs to the character after it, not to one behind a variable. */
  variable(): void {
    this.escaped = false;
  }
}

function quotedVariables(pieces: Pieces): boolean[] {
  const scan = new QuoteScan();
  return pieces.map((piece) => {
    if (piece === undefined) {
      scan.variable();
      return scan.inString;
    }
    for (const ch of piece) scan.next(ch);
    return false;
  });
}

function linesOf(pieces: Pieces): Pieces[] {
  const lines: (string | undefined)[][] = [[]];
  for (const piece of pieces) {
    if (piece === undefined) {
      lines.at(-1)!.push(piece);
      continue;
    }
    const [first, ...more] = piece.split('\n');
    lines.at(-1)!.push(first);
    for (const text of more) lines.push([text]);
  }
  return lines.filter((line) => line.some((p) => p === undefined || p.trim() !== ''));
}

function errorOf(units: readonly Pieces[]): { error?: string } {
  for (const pieces of units) {
    const isQuoted = quotedVariables(pieces);
    if (pieces.some((p, i) => p === undefined && isQuoted[i] && /(?:^|[^\\])(?:\\\\)*\\$/.test(pieces[i - 1] ?? ''))) {
      return { error: 'a backslash directly before a variable; write two for a backslash in the text' };
    }
    // Text can stand for a key, and a number can be part of a longer one.
    const sample = (value: string): string => pieces.map((p, i) => p ?? (isQuoted[i] ? 'x' : value)).join('');
    const error = parseError(sample('"x"'));
    if (error !== undefined && parseError(sample('0')) !== undefined) return { error };
  }
  return {};
}

function parseError(text: string): string | undefined {
  try {
    JSON.parse(text);
    return undefined;
  } catch (e) {
    return e instanceof Error ? e.message : String(e);
  }
}
