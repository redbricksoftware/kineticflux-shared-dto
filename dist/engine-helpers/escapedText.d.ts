/** A part of a text, `end` not included. */
export interface Place {
    start: number;
    end: number;
}
/**
 * A text without its escapes. Two texts have the same folded form when one is the JSON of
 * the other, or is percent-encoded, however often it was quoted: all backslashes are gone, `\uXXXX`
 * and `%XX` are the character, a line break is the same as the `n` of its escape, and a blank is the
 * same as a `+`. It has one character for each byte of UTF-8, which is what `%XX` stands for. It is
 * for comparing only.
 */
declare class FoldedText {
    private readonly original;
    readonly text: string;
    /** Where each byte starts in the original, with its escapes. */
    private readonly starts;
    constructor(original: string);
    placeOf(start: number, length: number): Place;
    /** {@link wholeBase64Place} for a place in the folded text, where a blank is a `+`, too. */
    base64PlaceOf(start: number, length: number): Place;
}
/** The text without its escapes, or `undefined` when nothing in it is escaped. */
export declare function foldEscapes(text: string): FoldedText | undefined;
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
export declare function escapedFormsOf(secret: string): SecretForms;
/** The place of a part of a base64 text with the character on either side, which can hold a few bits of it. */
export declare function wholeBase64Place(text: string, { start, end }: Place): Place;
/** The text with `[REDACTED]` for each place. Places that overlap are one. */
export declare function redactPlaces(text: string, places: Place[]): string;
export {};
