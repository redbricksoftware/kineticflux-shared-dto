import { escapedFormsOf, foldEscapes, redactPlaces, wholeBase64Place } from './escapedText.js';
import { mapDeep } from './mapDeep.js';
/** Shorter texts are not treated as secrets: they are in too many other words. */
export const MIN_SECRET_LENGTH = 6;
/** Up to so many, looking for each is faster than reading the text by character. */
const FEW = 64;
/** Finds many texts in one pass: the time does not depend on how many there are. */
class TextFinder {
    all = new Set();
    byTail = new Map();
    add(secret) {
        if (secret.length < MIN_SECRET_LENGTH || this.all.has(secret))
            return;
        this.all.add(secret);
        const tail = secret.slice(-MIN_SECRET_LENGTH);
        const same = this.byTail.get(tail);
        if (same)
            same.push(secret);
        else
            this.byTail.set(tail, [secret]);
    }
    get isEmpty() { return this.all.size === 0; }
    placesIn(text) {
        const found = [];
        if (this.all.size <= FEW) {
            let any = false;
            for (const secret of this.all) {
                if (text.includes(secret)) {
                    any = true;
                    break;
                }
            }
            if (!any)
                return found;
        }
        for (let end = MIN_SECRET_LENGTH; end <= text.length; end++) {
            const ending = this.byTail.get(text.slice(end - MIN_SECRET_LENGTH, end))?.filter((secret) => text.endsWith(secret, end)) ?? [];
            if (ending.length === 0)
                continue;
            let start = end - Math.max(...ending.map((secret) => secret.length));
            // One secret can be part of another, or overlap with it.
            for (let last = found.at(-1); last && last.end > start; last = found.at(-1)) {
                start = Math.min(start, last.start);
                found.pop();
            }
            found.push({ start, end });
        }
        return found;
    }
}
/**
 * The texts that must not be saved, and their removal from what is. A loop can add one
 * for every item, so the time to clean a text does not depend on how many there are.
 */
export class SecretTexts {
    asWritten = new TextFinder();
    /** For texts in which a secret can be escaped. (runner-231-01) */
    folded = new TextFinder();
    /** Parts of base64 texts that hold a secret. (runner-264-17) */
    base64 = new TextFinder();
    /** Too short to look for inside a text: replaced only where one is a whole value. */
    whole = new Set();
    add(secret) {
        if (secret.length < MIN_SECRET_LENGTH)
            return;
        this.asWritten.add(secret);
        const forms = escapedFormsOf(secret);
        if (forms.folded)
            this.folded.add(forms.folded);
        for (const form of forms.literal)
            this.asWritten.add(form);
        for (const form of forms.base64)
            this.base64.add(form);
    }
    /** A secret that somebody has stored, so it is one however short it is. */
    addStored(secret) {
        if (secret.length >= MIN_SECRET_LENGTH)
            this.add(secret);
        else if (secret !== '')
            this.whole.add(secret);
    }
    /** `value` with every secret in its texts replaced, or `value` itself when it has none. */
    redact(value) {
        if (this.asWritten.isEmpty && this.whole.size === 0)
            return value;
        return mapDeep(value, (part) => {
            if (typeof part !== 'string')
                return undefined;
            const text = this.redactText(part);
            return text === part ? undefined : { to: text };
        });
    }
    redactText(text) {
        if (text.length < MIN_SECRET_LENGTH)
            return this.whole.has(text) ? '[REDACTED]' : text;
        const places = this.asWritten.placesIn(text);
        for (const place of this.base64.placesIn(text))
            places.push(wholeBase64Place(text, place));
        const folded = !this.folded.isEmpty || !this.base64.isEmpty ? foldEscapes(text) : undefined;
        if (folded) {
            for (const { start, end } of this.folded.placesIn(folded.text))
                places.push(folded.placeOf(start, end - start));
            for (const { start, end } of this.base64.placesIn(folded.text))
                places.push(folded.base64PlaceOf(start, end - start));
        }
        return redactPlaces(text, places);
    }
}
