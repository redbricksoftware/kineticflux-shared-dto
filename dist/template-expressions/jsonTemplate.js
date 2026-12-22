export function readJsonTemplate(segments) {
    const pieces = segments.map((s) => (s.kind === 'literal' ? s.text : undefined));
    const isQuoted = quotedVariables(pieces);
    if (isMeantAsJson(pieces))
        return { kind: 'json', ...errorOf([pieces]), isQuoted };
    const lines = linesOf(pieces);
    if (lines.length > 1 && lines.every(isMeantAsJson))
        return { kind: 'ndjson', ...errorOf(lines), isQuoted };
    return { kind: 'text', isQuoted };
}
/** A JSON token after `{`, or after `[`: up to where the token could end. */
const AFTER_BRACE = /^\s*["}]/;
const AFTER_BRACKET = /^\s*(?:["{[\]]|(?:-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?|true|false|null)(?=[\s,\]]|$))/;
function isMeantAsJson(pieces) {
    const start = pieces.findIndex((p) => p === undefined || p.trim() !== '');
    const text = pieces[start]?.trimStart();
    const open = text?.[0];
    if (text === undefined || (open !== '{' && open !== '['))
        return false;
    const rest = text.slice(1);
    if (rest.trim() === '' && start + 1 < pieces.length) {
        // A variable comes first. In an object it can only be a key.
        if (open === '{' && !/^\s*:/.test(pieces[start + 2] ?? ''))
            return false;
    }
    else if (!(open === '{' ? AFTER_BRACE : AFTER_BRACKET).test(rest))
        return false;
    return !hasMoreAfterClosing(pieces.slice(start));
}
function hasMoreAfterClosing(pieces) {
    let depth = 0;
    let closed = false;
    const scan = new QuoteScan();
    for (const piece of pieces) {
        if (piece === undefined) {
            if (closed)
                return true;
            scan.variable();
            continue;
        }
        for (const ch of piece) {
            if (closed) {
                if (ch.trim() !== '')
                    return true;
                continue;
            }
            if (scan.next(ch))
                continue;
            if (ch === '{' || ch === '[')
                depth++;
            else if (ch === '}' || ch === ']')
                closed = --depth === 0;
        }
    }
    return false;
}
/** Follows the quotes of JSON in the author's text. */
class QuoteScan {
    inString = false;
    escaped = false;
    /** Is the character in a string, or a quote around one? */
    next(ch) {
        if (this.escaped)
            this.escaped = false;
        else if (ch === '"') {
            this.inString = !this.inString;
            return true;
        }
        else if (this.inString && ch === '\\')
            this.escaped = true;
        return this.inString;
    }
    /** A backslash belongs to the character after it, not to one behind a variable. */
    variable() {
        this.escaped = false;
    }
}
function quotedVariables(pieces) {
    const scan = new QuoteScan();
    return pieces.map((piece) => {
        if (piece === undefined) {
            scan.variable();
            return scan.inString;
        }
        for (const ch of piece)
            scan.next(ch);
        return false;
    });
}
function linesOf(pieces) {
    const lines = [[]];
    for (const piece of pieces) {
        if (piece === undefined) {
            lines.at(-1).push(piece);
            continue;
        }
        const [first, ...more] = piece.split('\n');
        lines.at(-1).push(first);
        for (const text of more)
            lines.push([text]);
    }
    return lines.filter((line) => line.some((p) => p === undefined || p.trim() !== ''));
}
function errorOf(units) {
    for (const pieces of units) {
        const isQuoted = quotedVariables(pieces);
        if (pieces.some((p, i) => p === undefined && isQuoted[i] && /(?:^|[^\\])(?:\\\\)*\\$/.test(pieces[i - 1] ?? ''))) {
            return { error: 'a backslash directly before a variable; write two for a backslash in the text' };
        }
        // Text can stand for a key, and a number can be part of a longer one.
        const sample = (value) => pieces.map((p, i) => p ?? (isQuoted[i] ? 'x' : value)).join('');
        const error = parseError(sample('"x"'));
        if (error !== undefined && parseError(sample('0')) !== undefined)
            return { error };
    }
    return {};
}
function parseError(text) {
    try {
        JSON.parse(text);
        return undefined;
    }
    catch (e) {
        return e instanceof Error ? e.message : String(e);
    }
}
