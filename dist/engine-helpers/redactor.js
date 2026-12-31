import { escapedFormsOf, foldEscapes, redactPlaces, wholeBase64Place } from './escapedText.js';
import { SecretTexts } from './secretTexts.js';
/**
 * Secret-prefix redaction for ContentBlock string fields.
 *
 * Scans string values for known secret prefixes and replaces matches with
 * `[REDACTED]`. Applied at the emit boundary (once, before the event hits
 * Redis) so in-flight events are already safe.
 *
 * Catalog of patterns (keep in sync with
 * runner/tests/engine/content-blocks/redaction-catalog.test.ts):
 *   Bearer <token>          — HTTP Authorization header
 *   AKIA...                 — AWS access key ID
 *   sk-... / sk-proj-...    — OpenAI API keys
 *   SG.<segment>            — SendGrid API keys
 *   xoxb-...                — Slack bot tokens
 *   sk_live_...             — Stripe live secret keys
 *   pi_..._secret_... / seti_..._secret_...  — Stripe PaymentIntent/SetupIntent client secrets
 *   xkeysib-...             — Brevo (formerly Sendinblue) API keys
 *   scheme://user:...@host  — the password of an address, and what else gives access in one
 *
 * Pattern additions here automatically pick up the redaction-catalog test
 * (`runner/tests/engine/content-blocks/redaction-catalog.test.ts`).
 */
/**
 * "task-management-board" is no OpenAI key: words and numbers count only where no word goes
 * on. Anything else, such as "a1b" or a capital, is a key wherever it stands: after the end
 * of a colour code, of "%2520" or of "\\n" is none of our business to know. (runner-153-03)
 */
const START = '(?:(?<![A-Za-z0-9])|(?=[A-Za-z]{2,4}[-_.][a-z0-9_.-]{0,300}?(?:[A-Z]|[a-z][0-9]|[0-9][a-z])))';
const SECRET_PATTERNS = [
    // Bearer tokens (capture the token after "Bearer ")
    /Bearer\s+([A-Za-z0-9\-._~+/]+=*)/g,
    // AWS access key IDs (AKIA... format)
    /AKIA[A-Z0-9]{16}/g,
    // OpenAI sk- keys (including sk-proj- variants)
    new RegExp(`${START}sk-[A-Za-z0-9_-]{10,}`, 'g'),
    // SendGrid SG. keys
    new RegExp(`${START}SG\\.[A-Za-z0-9_-]{10,}\\.[A-Za-z0-9_-]{10,}`, 'g'),
    // Slack bot tokens
    /xoxb-[0-9A-Za-z-]+/g,
    // Stripe live secret keys
    new RegExp(`${START}sk_live_[0-9A-Za-z]{10,}`, 'g'),
    // Stripe PaymentIntent / SetupIntent client secrets (RUNNER-SEC-006) — a live
    // payment capability secret Stripe documents as must-not-log.
    new RegExp(`${START}(?:pi|seti)_[0-9A-Za-z]+_secret_[0-9A-Za-z]+`, 'g'),
    // Brevo (Sendinblue) API keys
    /xkeysib-[0-9a-f]{64}-[A-Za-z0-9]+/g,
];
/** What stands for a password in a documentation, or a template for one. */
const PLACEHOLDER = /^(?:pass|password|passwd|pwd|secret|<[^<>]*>|\*+|x{3,}|\$\{[^{}]*\}|\{\{[^{}]*\}\})$/i;
const isWritten = (value) => !PLACEHOLDER.test(value);
const hasLetterAndDigit = (value) => /\d/.test(value) && /[a-z]/i.test(value);
const isToken = (value) => value.length >= 8 && (hasLetterAndDigit(value) || (value.length >= 20 && !/^[a-z]+$/.test(value)));
/** What stands after the scheme of an address, also as JSON (once or twice) or a query writes it. */
const COLON = String.raw `(?::|%(?:25)?3a)`;
const SLASH = String.raw `(?:\\{0,4}/|\\{1,4}u002f|%(?:25)?2f)`;
const SCHEME_END = `${COLON}${SLASH}{2}`;
/** A part of a password without blanks: one `@` ends it, or the next address. */
const WORD = `(?:(?!${SCHEME_END})[^\\s"@]){1,100}`;
/** A number, or a template, that ends there or before the path. */
const PORT = String.raw `(?:\d{1,5}|\{\{[^{}]{1,100}\}\})(?:[\s/?#,;"'\\)\]}<>&|]|:\s|$)`;
/** What stands before a name in a query, also as JSON writes it, and a value there. */
const BEFORE_NAME = String.raw `(?:[?&#;]|\\{1,4}u0026)`;
const IN_QUERY = String.raw `(?:[^\s&#"'<>\\]|\\(?!\\{0,7}(?:u0026|["nrt])))`;
/** The same in an address that is encoded as a whole, once or twice. */
const BEFORE_ENCODED_NAME = '%(?:25)?(?:3f|26|23)';
const IN_ENCODED_QUERY = String.raw `(?:[^\s&#"'<>\\%]|%(?!(?:25)?(?:26|23|22)))`;
/** Of credentials, and of what can also be a place in a list. */
const SECRET_NAME = '(?:password|passwd|pwd|(?:x[_-]?)?api[_-]?key|(?:access|refresh|id|auth|oauth|session)[_-]?token|client[_-]?secret)';
const TOKEN_NAME = '(?:token|sig|signature|x-amz-signature|x-amz-security-token|x-goog-signature|auth|secret)';
/**
 * The credentials in an address, and which of them are real. (svc-1017-02) The forms of an address are those of
 * svc's secret-pattern-detector.ts, which says why they are written so; change them in both. The names in a query and
 * the webhooks go further here. Each is linear in the length of the text.
 *
 * Not found: a password with an encoded slash, ? or # in an address that is encoded as a whole; one of SQL Server in
 * quotation marks, or in front of the server and the user. A sentence with a mail address right after `https://host:`
 * is taken for a password.
 */
const ADDRESS_CREDENTIALS = [
    // postgres://user:password@host
    [
        new RegExp(String.raw `(?<=[a-z0-9]${SCHEME_END}(?!\[)[^\s/?#:"]{0,200}:)(?!${PORT})` +
            String.raw `((?:(?:(?!${SCHEME_END})[^\s"@]|"(?![,:}\]\s]))+|${WORD}(?:(?<![,;.)\]}'>]) {1,3}${WORD}){1,8})(?:@[^\s/?#@"',;]+)*)(?=@)`, 'gi'),
        isWritten,
    ],
    // The same, encoded as a whole, as in the query of another address.
    [/(?<=[a-z0-9]%(?:25)?3a(?:%(?:25)?2f){2}[^\s/?#:"&@%]{0,200}%(?:25)?3a)((?:(?!%(?:25)?(?:2f|3f|23))[^\s"&@])+)(?=%(?:25)?40)/gi, isWritten],
    // https://token@host, https://token:x-oauth-basic@host, https://token:api_token@host
    [new RegExp(String.raw `(?<=https?${SCHEME_END})((?:[^\s/?#:"@\\%]|%(?!(?:25)?(?:3a|40|2f))){1,2000})(?=(?:${COLON}(?:x-oauth-basic|api_token|x)?)?(?:@|%(?:25)?40))`, 'gi'), isToken],
    // user:password@tcp(host)
    [/(?<=(?:^|[\s"'`=])[^\s:@/"'`=]{1,100}:)([^\s"]{1,200})(?=@(?:tcp|unix)\()/gi, isWritten],
    // jdbc:oracle:thin:user/password@host
    [/(?<=jdbc:oracle:(?:thin|oci8?):[^\s/@"']{1,100}\/)([^\s@"']{1,200})(?=@)/gi, isWritten],
    // jdbc:sqlserver://host;user=sa;password=…, Server=…;User Id=sa;Password=…
    [/(?<=(?:sqlserver:|\b(?:server|data source|host|user id|uid|database|initial catalog)=)[^\n"'`]{0,300};\s?(?:password|pwd)=)(?:[^\s;"'`\\]|\\(?!\\{0,7}(?:["'`]|[nrt](?![^\s;"'`\\]))))+/gi, isWritten],
    // ?password=…, #access_token=…, and a token or a signature, whose name can also be that of a place in a list
    [new RegExp(String.raw `(?<=${BEFORE_NAME}${SECRET_NAME}=)${IN_QUERY}{6,}`, 'gi'), (value) => isWritten(value) && hasLetterAndDigit(value)],
    [new RegExp(String.raw `(?<=${BEFORE_NAME}${TOKEN_NAME}=)${IN_QUERY}{16,}`, 'gi'), hasLetterAndDigit],
    [new RegExp(String.raw `(?<=${BEFORE_ENCODED_NAME}${SECRET_NAME}%(?:25)?3d)${IN_ENCODED_QUERY}{6,}`, 'gi'), (value) => isWritten(value) && hasLetterAndDigit(value)],
    [new RegExp(String.raw `(?<=${BEFORE_ENCODED_NAME}${TOKEN_NAME}%(?:25)?3d)${IN_ENCODED_QUERY}{16,}`, 'gi'), hasLetterAndDigit],
    // The key of an Azure storage account or service bus
    [/(?<=(?:AccountKey|SharedAccessKey)=)[A-Za-z0-9+/=]{16,}/gi, () => true],
    // The bot of Telegram, alone and in the address of its API
    [new RegExp(String.raw `(?:(?<=bot)|(?<![A-Za-z0-9])|(?<=\\[nrt]))\d{8,10}${COLON}[A-Za-z0-9_-]{35}(?![A-Za-z0-9_-])`, 'gi'), () => true],
    // Who has the address of a webhook may post there. No \b before the host: the F of an encoded slash can stand there.
    [new RegExp(String.raw `(?<=hooks\.slack(?:-gov)?\.com${SLASH}(?:services|workflows|triggers)${SLASH})[A-Za-z0-9]+(?:${SLASH}[A-Za-z0-9]+){1,6}`, 'gi'), (value) => value.length >= 10],
    [new RegExp(String.raw `(?<=discord(?:app)?\.com${SLASH}api${SLASH}(?:v\d{1,2}${SLASH})?webhooks${SLASH}\d{10,25}${SLASH})[A-Za-z0-9_-]{20,}`, 'gi'), () => true],
    [new RegExp(String.raw `(?<=hooks\.zapier\.com${SLASH}hooks${SLASH}(?:catch|standard)${SLASH})[A-Za-z0-9]+(?:${SLASH}[A-Za-z0-9]+){1,6}`, 'gi'), () => true],
    [new RegExp(String.raw `(?<=(?:webhook\.office\.com${SLASH}webhookb2|outlook\.office(?:365)?\.com${SLASH}webhook)${SLASH})(?:[^\s"'<>\\]|\\(?!\\{0,7}["nrt])){20,}`, 'gi'), () => true],
];
/**
 * Replace known secret patterns in a string with `[REDACTED]`.
 *
 * The optional `secretValues` set carries the run's resolved plaintext secret
 * values (from templates / generic_http connectors / vault). The prefix
 * catalog only catches well-known vendor formats; an exact-match pass over the
 * resolved values catches raw keys, basic-auth base64, and custom-header
 * tokens that have no recognizable prefix. (audit: redactor.ts:58)
 *
 * Returns the redacted string; does not mutate the input.
 */
// Fast combined pre-check avoids 24 separate matchAll() passes on clean strings.
const SECRET_FAST_CHECK = /Bearer\s|AKIA|sk-|SG\.|xoxb-|sk_live_|pi_|seti_|xkeysib-|:=|password|passwd|pwd|api[_-]?key|token|secret|sig|signature|auth|AccountKey|SharedAccessKey|hooks\.slack|discord(?:app)?\.com|hooks\.zapier|webhook\.office|outlook\.office|jdbc:|@(?:tcp|unix)\(|(?::|%(?:25)?3a)(?:\\{0,4}\/|\\{1,4}u002f|%(?:25)?2f)|\d{8,10}(?::|%(?:25)?3a)[A-Za-z0-9_-]{35}/i;
const SECRET_TEXTS_CACHE = new WeakMap();
function cachedSecretTexts(secretValues) {
    const existing = SECRET_TEXTS_CACHE.get(secretValues);
    if (existing && existing.size === secretValues.size)
        return existing;
    const texts = new SecretTexts();
    const short = [];
    for (const s of secretValues) {
        if (!s)
            continue;
        if (s.length < 6)
            short.push(s);
        else
            texts.add(s);
    }
    const entry = { size: secretValues.size, texts, short };
    SECRET_TEXTS_CACHE.set(secretValues, entry);
    return entry;
}
export function redactSecrets(value, secretValues) {
    // Every place is found in the text as it came in. Replacing one kind after the
    // other left the rest of a secret readable of which a pattern had taken a part.
    const found = [];
    if (SECRET_FAST_CHECK.test(value)) {
        for (const pattern of SECRET_PATTERNS) {
            for (const match of value.matchAll(pattern))
                found.push({ start: match.index, end: match.index + match[0].length });
        }
        for (const [form, holds] of ADDRESS_CREDENTIALS) {
            for (const match of value.matchAll(form))
                if (holds(match[0]))
                    found.push({ start: match.index, end: match.index + match[0].length });
        }
    }
    // A secret in a JSON text, or in one that quotes another, is written with escapes (runner-231-01),
    // one in an address percent-encoded, and one in a header in base64 (runner-264-17).
    const hasSecrets = Boolean(secretValues && secretValues.size > 0);
    if (hasSecrets) {
        const folded = foldEscapes(value);
        if (secretValues.size > 16) {
            const { texts, short } = cachedSecretTexts(secretValues);
            const cleaned = texts.redact(value);
            if (cleaned !== value) {
                // Re-collect exact places via linear scan only when a long secret actually hit.
                for (const secret of secretValues) {
                    if (secret.length < 6)
                        continue;
                    addPlaces(found, value, secret);
                    const forms = formsIn(secretValues, secret);
                    for (const form of forms.literal)
                        addPlaces(found, value, form);
                    for (const form of forms.base64)
                        addPlaces(found, value, form, (start, length) => wholeBase64Place(value, { start, end: start + length }));
                    if (!folded)
                        continue;
                    const { text } = folded;
                    if (forms.folded)
                        addPlaces(found, text, forms.folded, (start, length) => folded.placeOf(start, length));
                    for (const form of forms.base64)
                        addPlaces(found, text, form, (start, length) => folded.base64PlaceOf(start, length));
                }
            }
            for (const secret of short) {
                addPlaces(found, value, secret);
                const forms = formsIn(secretValues, secret);
                for (const form of forms.literal)
                    addPlaces(found, value, form);
            }
        }
        else {
            for (const secret of secretValues) {
                if (!secret)
                    continue; // an empty text is found everywhere
                addPlaces(found, value, secret);
                const forms = formsIn(secretValues, secret);
                for (const form of forms.literal)
                    addPlaces(found, value, form);
                for (const form of forms.base64)
                    addPlaces(found, value, form, (start, length) => wholeBase64Place(value, { start, end: start + length }));
                if (!folded)
                    continue;
                const { text } = folded;
                if (forms.folded)
                    addPlaces(found, text, forms.folded, (start, length) => folded.placeOf(start, length));
                for (const form of forms.base64)
                    addPlaces(found, text, form, (start, length) => folded.base64PlaceOf(start, length));
            }
        }
    }
    return redactPlaces(value, found);
}
/** The forms of each secret, for as long as the run keeps the secrets. */
const FORMS = new WeakMap();
function formsIn(secrets, secret) {
    let known = FORMS.get(secrets);
    if (!known)
        FORMS.set(secrets, (known = new Map()));
    let forms = known.get(secret);
    if (!forms)
        known.set(secret, (forms = escapedFormsOf(secret)));
    return forms;
}
/** Adds every place of `secret` in `text`. `placeOf` says where that is in the original. */
function addPlaces(found, text, secret, placeOf = (start, length) => ({ start, end: start + length })) {
    let last;
    for (let at = text.indexOf(secret); at !== -1; at = text.indexOf(secret, at + 1)) {
        const place = placeOf(at, secret.length);
        // A secret that overlaps itself: a long row of one character is one place.
        if (last && place.start < last.end)
            last.end = place.end;
        else
            found.push(last = place);
    }
}
/**
 * Walk every string leaf of a ContentBlock and apply redactSecrets in-place.
 * Mutates the block object. Called once at emit time.
 *
 * WARNING: mutates obj in-place. The emit path now validates BEFORE redacting
 * (so an invalid block throws untouched), but this function must still be safe
 * on cyclic input on its own: a `seen` WeakSet short-circuits any object/array
 * already entered, preventing infinite recursion / stack overflow on a hot path
 * regardless of call order. (audit: content-blocks/emitter.ts:18)
 */
export function redactContentBlockSecrets(obj, opts = {}, seen = new WeakSet()) {
    if (obj === null || obj === undefined)
        return;
    if (typeof obj === 'object') {
        if (seen.has(obj))
            return;
        seen.add(obj);
        if (Array.isArray(obj)) {
            for (let i = 0; i < obj.length; i++) {
                if (typeof obj[i] === 'string') {
                    obj[i] = redactSecrets(obj[i], opts.secretValues);
                }
                else {
                    redactContentBlockSecrets(obj[i], opts, seen);
                }
            }
        }
        else {
            const record = obj;
            for (const key of Object.keys(record)) {
                if (typeof record[key] === 'string') {
                    record[key] = redactSecrets(record[key], opts.secretValues);
                }
                else {
                    redactContentBlockSecrets(record[key], opts, seen);
                }
            }
        }
    }
}
