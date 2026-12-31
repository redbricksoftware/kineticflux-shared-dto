/** A part of a text, `end` not included. */
export interface Place { start: number; end: number }

/** Shorter texts are in too many other words to be compared without their escapes. */
const MIN_FOLDED_LENGTH = 6;
const BACKSLASH = 92;
const PERCENT = 37;
/** Characters that JSON escapes with a letter, and the blank, which a form writes as `+`. */
const LETTER_OF: Readonly<Record<number, number>> = { 8: 98, 9: 116, 10: 110, 12: 102, 13: 114, 32: 43 };

/** The hexadecimal number of `count` digits at `at`, or -1. */
function hexAt(text: string, at: number, count: number): number {
  let value = 0;
  for (let i = at; i < at + count; i++) {
    const code = text.charCodeAt(i) | 32; // small letters; digits stay as they are
    const digit = code >= 48 && code <= 57 ? code - 48 : code >= 97 && code <= 102 ? code - 87 : -1;
    // Below 48 the `| 32` can make a digit of a control character.
    if (digit === -1 || text.charCodeAt(i) < 48) return -1;
    value = value * 16 + digit;
  }
  return value;
}

/** The code in `uXXXX` at `at`, or -1. */
const codeAt = (text: string, at: number): number => (text.charCodeAt(at) === 117 ? hexAt(text, at + 1, 4) : -1);

/**
 * A text without its escapes. Two texts have the same folded form when one is the JSON of
 * the other, or is percent-encoded, however often it was quoted: all backslashes are gone, `\uXXXX`
 * and `%XX` are the character, a line break is the same as the `n` of its escape, and a blank is the
 * same as a `+`. It has one character for each byte of UTF-8, which is what `%XX` stands for. It is
 * for comparing only.
 */
class FoldedText {
  readonly text: string;
  /** Where each byte starts in the original, with its escapes. */
  private readonly starts: Int32Array;

  constructor(private readonly original: string) {
    const size = Buffer.byteLength(original);
    const bytes = Buffer.alloc(size);
    this.starts = new Int32Array(size + 1);
    let length = 0;
    let at = 0;
    let high = 0; // the first half of a character of two, just written
    while (at < original.length) {
      const start = at;
      this.starts[length] = start;
      let code = original.charCodeAt(at++);
      let isByte = false;
      // A backslash can be written as a code or a byte, and so can a percent sign.
      while (code === BACKSLASH || code === PERCENT) {
        const next = code === BACKSLASH ? codeAt(original, at) : hexAt(original, at, 2);
        if (next !== -1) {
          isByte = code === PERCENT;
          at += isByte ? 2 : 5;
          code = next;
        } else if (code === BACKSLASH && at < original.length) {
          isByte = false;
          code = original.charCodeAt(at++);
        } else {
          break;
        }
      }
      if (code === BACKSLASH) break; // Those at the end belong to no character.
      if (isByte || code < 0x80) {
        bytes[length++] = LETTER_OF[code] ?? code;
        high = 0;
        continue;
      }
      if (high !== 0 && code >= 0xdc00 && code <= 0xdfff) {
        length -= 3;
        const first = this.starts[length]!;
        const count = bytes.write(String.fromCharCode(high, code), length);
        this.starts.fill(first, length, length += count);
        high = 0;
        continue;
      }
      high = code >= 0xd800 && code <= 0xdbff ? code : 0;
      const count = bytes.write(String.fromCharCode(code), length);
      this.starts.fill(start, length, length += count);
    }
    if (length === 0 || this.starts[length] === 0) this.starts[length] = original.length;
    this.text = bytes.toString('latin1', 0, length);
  }

  placeOf(start: number, length: number): Place {
    return { start: this.starts[start]!, end: this.starts[start + length]! };
  }

  /** {@link wholeBase64Place} for a place in the folded text, where a blank is a `+`, too. */
  base64PlaceOf(start: number, length: number): Place {
    const whole = wholeBase64Place(this.text, { start, end: start + length });
    const isBlank = (at: number): boolean => this.original.charAt(this.starts[at]!) === ' ';
    if (whole.start < start && isBlank(whole.start)) whole.start++;
    if (whole.end > start + length && isBlank(whole.end - 1)) whole.end--;
    return this.placeOf(whole.start, whole.end - whole.start);
  }
}

/** The text without its escapes, or `undefined` when nothing in it is escaped. */
export function foldEscapes(text: string): FoldedText | undefined {
  return text.includes('\\') || /%[0-9a-f]{2}/i.test(text) ? new FoldedText(text) : undefined;
}

export interface SecretForms {
  /** To look for in a folded text. */
  readonly folded?: string;
  /** To look for in the text as it is, besides the secret itself. */
  readonly literal: readonly string[];
  /** Parts of base64 texts, to look for in both. What is found needs {@link wholeBase64Place}. */
  readonly base64: readonly string[];
}

/**
 * What to look for to find a secret that was escaped or encoded. One that is too short to be
 * compared without its escapes is looked for as JSON writes it, once and twice, and percent-encoded;
 * in base64 it would be found in other texts, too.
 */
export function escapedFormsOf(secret: string): SecretForms {
  const folded = new FoldedText(secret).text;
  // Characters, not bytes: those from 0x80 to 0xbf go on with one.
  if (folded.replace(/[\x80-\xbf]/g, '').length >= MIN_FOLDED_LENGTH) {
    return { folded, literal: secret.includes(' ') ? [secret.replaceAll(' ', '+')] : [], base64: base64FormsOf(secret) };
  }
  const once = JSON.stringify(secret).slice(1, -1);
  const percent = encodeURIComponent(Buffer.from(secret).toString()); // half a character throws
  const forms = [once, JSON.stringify(once).slice(1, -1), percent, percent.replace(/%../g, (code) => code.toLowerCase())];
  return { literal: [...new Set(forms)].filter((form) => form !== secret), base64: [] };
}

/**
 * The characters that a text gives in the base64 of any text around it, in both alphabets. Three
 * bytes are four characters, so there are three ways, by the number of bytes before it.
 */
function base64FormsOf(secret: string): string[] {
  const forms = new Set<string>();
  for (const encoding of ['base64', 'base64url'] as const) {
    for (let before = 0; before < 3; before++) {
      const bytes = Buffer.concat([Buffer.alloc(before), Buffer.from(secret)]);
      forms.add(bytes.toString(encoding).slice(Math.ceil((before * 8) / 6), Math.floor((bytes.length * 8) / 6)));
    }
  }
  return [...forms];
}

const isBase64 = (text: string, at: number): boolean => /[A-Za-z0-9+/_-]/.test(text.charAt(at));

/** The place of a part of a base64 text with the character on either side, which can hold a few bits of it. */
export function wholeBase64Place(text: string, { start, end }: Place): Place {
  return { start: isBase64(text, start - 1) ? start - 1 : start, end: isBase64(text, end) ? end + 1 : end };
}

/** The text with `[REDACTED]` for each place. Places that overlap are one. */
export function redactPlaces(text: string, places: Place[]): string {
  if (places.length === 0) return text;
  places.sort((a, b) => a.start - b.start);
  let result = '';
  let end = 0;
  for (const place of places) {
    if (place.start >= end) result += `${text.slice(end, place.start)}[REDACTED]`;
    end = Math.max(end, place.end);
  }
  return result + text.slice(end);
}
