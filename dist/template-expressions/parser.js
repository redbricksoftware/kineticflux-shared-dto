import { RESERVED_NOW_REF } from './date-presets.js';
function isIdentStart(ch) {
    return (ch >= 'A' && ch <= 'Z') || (ch >= 'a' && ch <= 'z') || ch === '_' || ch === '$';
}
function isIdentPart(ch) {
    return isIdentStart(ch) || (ch >= '0' && ch <= '9');
}
function isDigit(ch) {
    return ch >= '0' && ch <= '9';
}
function isWS(ch) {
    return ch === ' ' || ch === '\t';
}
function parseError(message, offset) {
    return { code: 'TEMPLATE_PARSE_ERROR', message, offset };
}
// DTO-SEC-001: the denylist of the data mapper's paths too — these names can
// pollute Object.prototype in the runner's shared worker process if a downstream
// evaluator does a naive obj[name] walk over the parsed path.
const isForbidden = (name) => name === '__proto__' || name === 'constructor' || name === 'prototype';
const forbiddenName = (name, offset) => parseError(`Property name "${name}" is not allowed (prototype-pollution guard)`, offset);
class Scanner {
    src;
    pos = 0;
    constructor(src) {
        this.src = src;
    }
    get position() {
        return this.pos;
    }
    peek() {
        return this.src[this.pos];
    }
    peekAt(delta) {
        return this.src[this.pos + delta];
    }
    advance() {
        return this.src[this.pos++];
    }
    skipWS() {
        while (this.pos < this.src.length && isWS(this.src[this.pos])) {
            this.pos++;
        }
    }
    readIdentifier() {
        const ch = this.peek();
        if (ch === undefined || !isIdentStart(ch))
            return null;
        let id = '';
        while (this.pos < this.src.length && isIdentPart(this.src[this.pos])) {
            id += this.advance();
        }
        return id;
    }
    // A vertex/node id is an opaque token: UUID/nanoid/underscore id — everything
    // up to the first '.', '|', whitespace, or the closing '}}'. We intentionally
    // allow '-' and a leading digit here (crypto.randomUUID() produces both),
    // unlike object key segments which keep the JS-identifier rule.
    readNodeId() {
        const ch = this.peek();
        if (ch === undefined || (!isIdentStart(ch) && !isDigit(ch) && ch !== '-'))
            return null;
        let id = '';
        while (this.pos < this.src.length) {
            const c = this.src[this.pos];
            if (!isIdentPart(c) && c !== '-')
                break;
            id += this.advance();
        }
        return id.length > 0 ? id : null;
    }
    // Max safe integer has 16 digits; cap at 15 to stay well within Number.MAX_SAFE_INTEGER.
    // Accumulating more than 15 digit characters signals an overflow — return a sentinel
    // that callers treat as an error.
    static MAX_INDEX_DIGITS = 15;
    readNonNegativeInt() {
        const ch = this.peek();
        if (ch === undefined || !isDigit(ch))
            return null;
        let s = '';
        while (this.pos < this.src.length && isDigit(this.src[this.pos])) {
            s += this.advance();
        }
        if (s.length > Scanner.MAX_INDEX_DIGITS)
            return 'OVERFLOW';
        return parseInt(s, 10);
    }
    readStringLiteral() {
        const quote = this.peek();
        if (quote !== "'" && quote !== '"') {
            return parseError('Expected quoted string literal', this.pos);
        }
        const startOffset = this.pos;
        this.advance();
        let value = '';
        while (this.pos < this.src.length) {
            const ch = this.src[this.pos];
            if (ch === '\\') {
                this.advance();
                if (this.pos >= this.src.length) {
                    return parseError('Unterminated string literal', startOffset);
                }
                const escaped = this.advance();
                if (escaped === 'n') {
                    value += '\n';
                }
                else if (escaped === 't') {
                    value += '\t';
                }
                else {
                    value += escaped;
                }
            }
            else if (ch === quote) {
                this.advance();
                return value;
            }
            else {
                value += this.advance();
            }
        }
        return parseError('Unterminated string literal', startOffset);
    }
    remaining() {
        return this.src.length - this.pos;
    }
    done() {
        return this.pos >= this.src.length;
    }
}
function parseRefBody(scanner) {
    scanner.skipWS();
    const nodeId = scanner.readNodeId();
    if (nodeId === null) {
        return parseError('Expected identifier at start of ref expression', scanner.position);
    }
    const path = [];
    while (!scanner.done()) {
        const ch = scanner.peek();
        if (ch === '.') {
            scanner.advance();
            const propName = scanner.readIdentifier();
            if (propName === null) {
                return parseError('Expected property name after "."', scanner.position);
            }
            if (isForbidden(propName))
                return forbiddenName(propName, scanner.position);
            path.push({ kind: 'prop', name: propName });
        }
        else if (ch === '[') {
            scanner.advance();
            const sign = scanner.peek();
            // A name that is no identifier: node["content-type"]. (shared-dto-017-02)
            if (sign === "'" || sign === '"') {
                const name = scanner.readStringLiteral();
                if (typeof name !== 'string')
                    return name;
                if (isForbidden(name))
                    return forbiddenName(name, scanner.position);
                if (scanner.peek() !== ']')
                    return parseError('Expected "]" after a quoted property name', scanner.position);
                scanner.advance();
                path.push({ kind: 'prop', name });
                continue;
            }
            if (sign === '-') {
                return parseError('Negative bracket index is not allowed', scanner.position);
            }
            const idxResult = scanner.readNonNegativeInt();
            if (idxResult === null) {
                return parseError('Expected a non-negative integer or a quoted property name inside "["', scanner.position);
            }
            if (idxResult === 'OVERFLOW') {
                return parseError('Bracket index is too large (overflows safe integer range)', scanner.position);
            }
            const idx = idxResult;
            if (scanner.peek() !== ']') {
                return parseError('Expected "]" to close bracket index', scanner.position);
            }
            scanner.advance();
            path.push({ kind: 'index', index: idx });
        }
        else {
            break;
        }
    }
    // `now` is the reserved date/time token — it resolves to the run-start
    // timestamp and takes no path. (spec §3.1)
    if (nodeId === RESERVED_NOW_REF && path.length > 0) {
        return parseError('"now" is a reserved date/time token and does not take a path', scanner.position);
    }
    const filters = [];
    scanner.skipWS();
    while (!scanner.done() && scanner.peek() === '|') {
        scanner.advance();
        scanner.skipWS();
        const filterName = scanner.readIdentifier();
        if (filterName === null) {
            return parseError('Expected filter name after "|"', scanner.position);
        }
        if (filterName !== 'default' && filterName !== 'date') {
            return parseError(`Unknown filter "${filterName}" — supported filters: "default", "date"`, scanner.position);
        }
        if (scanner.peek() !== '(') {
            return parseError('Expected "(" after filter name', scanner.position);
        }
        scanner.advance();
        scanner.skipWS();
        const firstArg = scanner.readStringLiteral();
        if (typeof firstArg !== 'string') {
            return firstArg;
        }
        const args = [firstArg];
        scanner.skipWS();
        while (scanner.peek() === ',') {
            scanner.advance();
            scanner.skipWS();
            const nextArg = scanner.readStringLiteral();
            if (typeof nextArg !== 'string') {
                return nextArg;
            }
            args.push(nextArg);
            scanner.skipWS();
        }
        if (scanner.peek() !== ')') {
            return parseError('Expected ")" to close filter argument list', scanner.position);
        }
        scanner.advance();
        if (filterName === 'default') {
            if (args.length !== 1) {
                return parseError('Filter "default" takes exactly one argument', scanner.position);
            }
            filters.push({ name: 'default', arg: firstArg });
        }
        else {
            if (args.length > 2) {
                return parseError('Filter "date" takes one or two arguments', scanner.position);
            }
            filters.push({ name: 'date', args });
        }
        scanner.skipWS();
    }
    return { nodeId, path, filters };
}
export function parseTemplate(input) {
    const scanner = new Scanner(input);
    const segments = [];
    let literalStart = 0;
    let literalBuf = '';
    while (!scanner.done()) {
        const refStartOffset = scanner.position;
        const ch = scanner.peek();
        if (ch === '{' && scanner.peekAt(1) === '{') {
            if (literalBuf.length > 0) {
                segments.push({ kind: 'literal', text: literalBuf, offset: literalStart });
                literalBuf = '';
            }
            scanner.advance();
            scanner.advance();
            const bodyResult = parseRefBody(scanner);
            if ('code' in bodyResult) {
                return { ok: false, error: { ...bodyResult, offset: refStartOffset } };
            }
            scanner.skipWS();
            if (scanner.peek() !== '}' || scanner.peekAt(1) !== '}') {
                return {
                    ok: false,
                    error: parseError('Expected "}}" to close ref expression', scanner.position),
                };
            }
            scanner.advance();
            scanner.advance();
            const rawEnd = scanner.position;
            const raw = input.slice(refStartOffset, rawEnd);
            segments.push({
                kind: 'ref',
                nodeId: bodyResult.nodeId,
                path: bodyResult.path,
                filters: bodyResult.filters,
                offset: refStartOffset,
                raw,
            });
            literalStart = scanner.position;
        }
        else {
            literalBuf += scanner.advance();
        }
    }
    if (literalBuf.length > 0) {
        segments.push({ kind: 'literal', text: literalBuf, offset: literalStart });
    }
    return { ok: true, segments };
}
