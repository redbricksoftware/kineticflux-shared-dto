// shared-dto/src/templates/templateFieldClassification.ts

import { VERTEX_SAMPLE_OUTPUTS_KEY, VertexSampleSourceENUM, type VertexOutputSampleDTO } from '../components/component-sample.dto.js';
import { InputTypeENUM } from '../shared/enums/inputType.enum.js';

/**
 * Canonical primitives for classifying which `node.data` fields on a saved
 * flow graph must never ship in a shared template (SVC-SEC-146 / WEB-SEC-170,
 * WS-7 Task 2 follow-up).
 *
 * A component's saved field value lives FLAT at `node.data[fieldName]` — a
 * sibling key of `componentId`.
 *
 * Prior to this export, svc (`shared/templates/templateFieldClassifier.ts`)
 * and web (`modals/shared/scanFields.ts`) each hand-duplicated this exact
 * set — web cannot import svc code, and neither could import the other, so
 * the two were kept in lockstep by hand + a cross-repo parity test. Hosting
 * them here in shared-dto (both packages already depend on it) removes that
 * hand-sync requirement going forward. Consumer migration to this export
 * happens in svc/web separately; until they cut over, keep any local copy
 * byte-for-byte identical to this one.
 */

/**
 * Manifest input types whose stored value must never ship in a shared
 * template:
 *  - SECRET / SECRET_FILE — hold a bare `secretRefId` (org-scoped Vault ref,
 *    leak-prone + useless cross-org).
 *  - CONNECTOR_INSTANCE — holds an org-specific connector-instance id the
 *    installer must re-pick; carrying it cross-org is a dangling binding
 *    (decision ACCEPTED: blank at publish — SEC-084/146).
 * All three are stripped at publish and backstopped at serve/install.
 */
export const LOCKED_INPUT_TYPES: ReadonlySet<InputTypeENUM> = new Set([
  InputTypeENUM.SECRET,
  InputTypeENUM.SECRET_FILE,
  InputTypeENUM.CONNECTOR_INSTANCE,
]);

/**
 * Keys on `node.data` that are framework metadata, never component inputs.
 *
 * Membership means "SKIP classification" — under the publish blanker's denylist
 * model (copy every key, delete the classified-secret ones) a reserved key is
 * therefore always KEPT verbatim. Do NOT add a key here to make it strip; that
 * achieves the exact opposite. `__sampleOutputs` is deliberately ABSENT for that
 * reason — it needs the value-rewriting treatment in
 * {@link scrubVertexSamplesForTemplate}, which callers must apply BEFORE this
 * check. See SVC-SEC-171.
 */
export const RESERVED_NODE_DATA_KEYS: ReadonlySet<string> = new Set(['componentId', 'componentVersion', 'errorPolicy']);

/**
 * How one `node.data` field must be treated when a flow becomes a template.
 *
 *  - SECRET_LOCKED    — manifest input type ∈ LOCKED_INPUT_TYPES. Stripped, no opt-out.
 *  - SECRET_SUSPECTED — the value (or something nested inside it) looks like a raw
 *                       credential. Stripped, no opt-out.
 *  - CAPTURED_SAMPLE  — `__sampleOutputs` carrying CAPTURED_RUN entries. The captured
 *                       entries are stripped, no opt-out; hand-authored ones survive.
 *  - OPTIONAL         — everything else. Kept unless the author opts in.
 */
export type TemplateFieldKind = 'SECRET_LOCKED' | 'SECRET_SUSPECTED' | 'CAPTURED_SAMPLE' | 'OPTIONAL';

/** Kinds the server strips regardless of what the client asked for. */
export function isServerAuthoritativeStrip(kind: TemplateFieldKind): boolean {
  return kind === 'SECRET_LOCKED' || kind === 'SECRET_SUSPECTED' || kind === 'CAPTURED_SAMPLE';
}

// ── Captured-run sample data (SVC-SEC-171) ───────────────────────────────────
//
// `node.data.__sampleOutputs` holds `VertexOutputSampleDTO[]`. A CAPTURED_RUN
// entry is, by definition, a REAL payload lifted out of a real run in the
// publishing org (it carries `capturedFromRunId`) — production PII, business
// records, or credentials embedded in a webhook/API response body. A
// COMMUNITY/PLATFORM-scope template is cross-org, so those entries must never
// travel with it.
//
// USER_PASTED entries are hand-authored by the template author — synthetic by
// construction, and the whole point of the authoring aid (downstream mapping and
// Assist need a concrete output shape). They are PRESERVED; the author can still
// opt to blank the field wholesale in the pre-publish review UI.
//
// SYSTEM samples need no handling here: they live on the component MANIFEST
// (`manifest.sampleOutputs`), never in the flow graph, and are re-resolved from
// the installer's own manifest by `effectiveSamples()`. Stripping the vertex
// list back to empty actually RESTORES the SYSTEM fallback (see
// `shared/utils/vertexSamples.ts`), so the feature degrades gracefully.

export interface VertexSampleScrubResult {
  /** Entries safe to ship: hand-authored (USER_PASTED) only. */
  retained: VertexOutputSampleDTO[];
  /** Entries dropped for carrying real run data (or for being unrecognizable). */
  removedCount: number;
  /** True when the stored value must be rewritten (or deleted, when `retained` is empty). */
  changed: boolean;
}

/**
 * An entry may ship only when it positively identifies as hand-authored.
 * Fail-closed: a non-object, a missing/unknown `source`, or a USER_PASTED entry
 * that nonetheless carries capture provenance is treated as captured.
 */
function isTemplateSafeSample(entry: unknown): entry is VertexOutputSampleDTO {
  if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) return false;
  const e = entry as Record<string, unknown>;
  if (e.source !== VertexSampleSourceENUM.USER_PASTED) return false;
  return e.capturedFromRunId === undefined && e.capturedAt === undefined;
}

/**
 * Split a stored `__sampleOutputs` value into what may ship and what may not.
 * Pure; never mutates the input array or its entries.
 *
 * A non-array value is malformed — no shape can be trusted, so the caller is
 * told to drop the key entirely (`changed: true`, empty `retained`).
 */
export function scrubVertexSamplesForTemplate(value: unknown): VertexSampleScrubResult {
  if (!Array.isArray(value)) return { retained: [], removedCount: 0, changed: true };
  const retained = value.filter(isTemplateSafeSample);
  return { retained, removedCount: value.length - retained.length, changed: retained.length !== value.length };
}

/** Re-exported so consumers get the key and its handling rule from one import. */
export { VERTEX_SAMPLE_OUTPUTS_KEY };

// ── Nested credential scan (SVC-SEC-172 / WEB-SEC-171) ───────────────────────
//
// Component inputs are frequently OBJECT- or ARRAY-valued (InputTypeENUM.DATA,
// TABLE, DATA_MAPPER_CONFIG, JSON_SCHEMA). The http-request component's
// `headers` is `Input.data(...)`, so `node.data.headers` is literally
// `{"Authorization": "Bearer sk-..."}`. A string-only heuristic never looks
// inside, so the credential shipped cross-org — and the pre-publish review UI
// echoed the first 80 characters of that JSON back to the author as an
// innocuous OPTIONAL row.
//
// The RECURSION lives here so svc and web cannot drift; each side passes its own
// already-parity-tested string predicate as `looksLikeSecretLeaf`.

/** Guards against stack overflow on deeply-nested (or adversarial) config. */
const MAX_SCAN_DEPTH = 64;

/**
 * Structural column names that carry no credential semantics of their own.
 *
 * A bare `key` is the left-hand column of the ubiquitous `{key, value}` row
 * shape used by TABLE inputs, header editors, and data-mapper configs — treating
 * it as sensitive would strip essentially every table-valued field from every
 * template. The exemption is exact-whole-key ONLY: `apiKey`, `api_key`,
 * `secretKey`, and `Authorization` are all still sensitive.
 */
const STRUCTURAL_KEY_NAMES = /^keys?$/i;

/** Name segments that name a credential, singular or plural. `key`, `token` and `cookie` have their own rules. */
const SENSITIVE_KEY_SEGMENTS = new Set(['secret', 'password', 'passwd', 'pwd', 'passphrase', 'authorization', 'bearer', 'credential']);

/**
 * Sensitive terms spelled with no internal boundary (`apikey`, `accesstoken`, …),
 * singular or plural. Also matched against two adjacent segments, so that `apiKeys`
 * is sensitive although a bare plural `keys` segment (`groupKeys`) is not.
 */
const SENSITIVE_KEY_COMPOUNDS = new Set(['apikey', 'accesskey', 'secretkey', 'privatekey', 'accesstoken', 'apitoken', 'apisecret', 'authtoken', 'clientsecret', 'refreshtoken', 'idtoken']);

// The lists below name ordinary configuration, mostly as spelled in the runner's
// component manifests. A `…Key` or `…Token` that is on none of them is treated as
// a credential: a match loses the author one field, a miss leaks a secret.

/** `issueKey`, `sort_key`, `Idempotency-Key`: the key of a thing, not one that opens it. */
const IDENTIFIER_KEY_QUALIFIERS = new Set(
  (
    'idempotency dedup dedupe deduplication issue ticket epic sprint board space folder object bucket file item record row field column property attribute ' +
    'entity resource document event message definition flag feature contact subscriber external parent child left right join lookup group sort order ordering ' +
    'partition range primary foreign unique composite natural business evaluated cache tier translation'
  ).split(' '),
);
/** Identifiers in some vendors and credentials in others (PagerDuty's `routing_key`): the value decides, in {@link isMadeOfWords}. */
const AMBIGUOUS_KEY_QUALIFIERS = new Set(['routing', 'project', 'environment']);
const WORD_SEPARATORS = /[\s._/:*#-]+/;
/** `eu`, `PROJ`, `preProduction`, `region2`, `2024`. */
const WORD = /^(?:[a-z]{1,16}|[A-Z]{1,10}|[A-Z]?[a-z]{2,16}(?:[A-Z][a-z]{2,16}){0,3})?\d{0,4}$/;

/** `nextPageToken`: a paging cursor. */
const CURSOR_TOKEN_QUALIFIERS = new Set(['page', 'next', 'continuation', 'sync']);
/** `maxTokens`, `cacheReadTokens`: an amount of text. */
const TOTAL_TOKEN_QUALIFIERS = new Set(['max', 'min', 'num', 'total']);
const COUNTED_TOKENS_QUALIFIERS = new Set(['input', 'output', 'prompt', 'completion', 'reasoning', 'cached', 'read', 'creation', 'embed', 'embedding', 'estimated', 'used', 'stop']);

/** Last segments that make the name describe a credential's settings instead of holding it. */
const DESCRIPTIVE_SUFFIXES = new Set(['type', 'cap', 'limit', 'budget', 'count', 'usage', 'used', 'length', 'ttl', 'expiry', 'policy', 'strategy', 'field', 'column', 'format', 'path', 'fingerprint', 'expression', 'phrases']);
const URL_SUFFIXES = new Set(['url', 'uri', 'endpoint']);

// The scan runs synchronously over text the author of a flow controls, up to the
// size limit of a flow. Every pattern and loop below must take linear time, and
// what a name says is worked out once per name, not once per value.

const singular = (term: string): string => term.replace(/s$/, '');

function keySegments(key: string): string[] {
  return key
    .replace(/([a-z0-9])([A-Z])/g, '$1_$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1_$2')
    .replace(/([a-zA-Z])(\d)/g, '$1_$2')
    .replace(/(\d)([a-zA-Z])/g, '$1_$2')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
}

/**
 * What a name says about the text stored under it. The four in the middle are
 * settled by the text itself, in {@link isCredentialText}.
 */
type NameKind = 'ordinary' | 'ambiguousKey' | 'bareTokens' | 'credentialUrl' | 'cookie' | 'credential';

function segmentKind(segments: string[], i: number, countsTokens: boolean): NameKind {
  const seg = segments[i];
  const prev = segments[i - 1] ?? '';
  if (SENSITIVE_KEY_SEGMENTS.has(singular(seg)) || SENSITIVE_KEY_COMPOUNDS.has(singular(seg)) || SENSITIVE_KEY_COMPOUNDS.has(singular(prev + seg))) return 'credential';
  if (seg === 'key') {
    if (IDENTIFIER_KEY_QUALIFIERS.has(prev)) return 'ordinary';
    return AMBIGUOUS_KEY_QUALIFIERS.has(prev) ? 'ambiguousKey' : 'credential';
  }
  if (singular(seg) === 'token') {
    if (CURSOR_TOKEN_QUALIFIERS.has(prev) || countsTokens) return 'ordinary';
    if (seg === 'token') return 'credential';
    return COUNTED_TOKENS_QUALIFIERS.has(prev) ? 'ordinary' : 'bareTokens';
  }
  return singular(seg) === 'cookie' ? 'cookie' : 'ordinary';
}

function nameKind(name: string): NameKind {
  if (STRUCTURAL_KEY_NAMES.test(name)) return 'ordinary';
  const segments = keySegments(name);
  const last = segments.at(-1) ?? '';
  const countsTokens = segments.some((s) => TOTAL_TOKEN_QUALIFIERS.has(s));
  const kinds = segments.map((_, i) => segmentKind(segments, i, countsTokens));
  const strongest = (['credential', 'cookie', 'bareTokens', 'ambiguousKey'] as const).find((k) => kinds.includes(k)) ?? 'ordinary';
  if (strongest === 'ordinary' || DESCRIPTIVE_SUFFIXES.has(last) || DESCRIPTIVE_SUFFIXES.has(singular(last))) return 'ordinary';
  return URL_SUFFIXES.has(last) ? 'credentialUrl' : strongest;
}

/**
 * True when a NESTED property key names a credential. Splits on camelCase,
 * underscore/hyphen, and letter↔digit boundaries, then compares each segment
 * exactly — so `monkey`, `keywords`, and `apikeyboard` never match.
 */
export function isSensitiveNestedKey(key: string): boolean {
  return nameKind(key) === 'credential';
}

const VARIABLE = /\{\{([^{}]+)\}\}/g;

/**
 * The expressions in `text` when it is nothing but `{{variables}}`, optionally after
 * an auth scheme (`Bearer {{secrets.api}}`). Null when there is any literal text,
 * which includes a quoted one inside the braces, as in `{{x | default('abc')}}`.
 */
function variablesOnly(text: string): string[] | null {
  const expressions = [...text.matchAll(VARIABLE)].map((m) => m[1].trim());
  if (expressions.length === 0 || expressions.some((e) => e === '' || /['"`]/.test(e.replace(/''|""/g, '')))) return null;
  return /^(?:basic|bearer|token)?[\s:]*$/i.test(text.replace(VARIABLE, '').trim()) ? expressions : null;
}

/**
 * False when `text` may be a generated key. Such a key can be short, have no digit
 * or contain punctuation (Flagsmith's `ser.…`), so what is recognised is ordinary
 * text: words, with a short number at most (`orders.*.eu1`, `my-project-2`), and
 * variables without a quoted literal.
 */
function isMadeOfWords(text: string): boolean {
  return text
    .replace(/\{\{[^{}'"`]+\}\}/g, '')
    .split(WORD_SEPARATORS)
    .every((word) => WORD.test(word));
}

/** A count (`4096`), or a label that says so (`Tokens used`). */
function isTokenCountOrLabel(text: string): boolean {
  return /^\d+$/.test(text) || (/^[a-z]+(?: [a-z]+)+$/i.test(text) && /\btokens?\b/i.test(text));
}

/** Cookies that hold a preference, and values that carry no information. */
const PREFERENCE_COOKIES = new Set(['consent', 'cookieconsent', 'gdpr', 'theme', 'lang', 'language', 'locale', 'currency', 'timezone', 'tz', 'country', 'region']);
const PREFERENCE_VALUE = /^[\w /.:+-]{1,32}$/;
const TRIVIAL_COOKIE_VALUE = /^(?:|yes|no|true|false|on|off|[01]|accepted|declined)$/i;
const COOKIE_ATTRIBUTES = new Set(['name', 'path', 'domain', 'expires', 'maxage', 'samesite', 'secure', 'httponly', 'priority']);

/** Whether one of `values`, stored in the cookie `name`, may identify someone. */
function isCredentialCookie(name: string, values: unknown[]): boolean {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (COOKIE_ATTRIBUTES.has(normalized)) return false;
  const isPreference = PREFERENCE_COOKIES.has(normalized);
  return values.some((value) => typeof value === 'string' && !TRIVIAL_COOKIE_VALUE.test(value) && !variablesOnly(value) && !(isPreference && PREFERENCE_VALUE.test(value)));
}

/** A `Cookie` or `Set-Cookie` header value. Text without a `name=` is a value of unknown origin. */
function isCredentialCookieHeader(text: string): boolean {
  return text.split(';').some((part) => {
    const [name, ...value] = part.trim().split('=');
    return value.length > 0 ? isCredentialCookie(name, [value.join('=')]) : isCredentialCookie('', [name]) && !COOKIE_ATTRIBUTES.has(name.toLowerCase());
  });
}

/** True when `text`, stored under a name of this kind, is a credential as far as the name can tell. */
function isCredentialText(kind: NameKind, text: string): boolean {
  if (kind === 'ordinary' || text.length === 0 || variablesOnly(text)) return false;
  switch (kind) {
    case 'ambiguousKey':
      return !isMadeOfWords(text);
    case 'bareTokens':
      return !isTokenCountOrLabel(text.trim());
    case 'credentialUrl':
      // User info or a query string can carry a credential; the rest is an address.
      return /[@?]/.test(text);
    case 'cookie':
      return isCredentialCookieHeader(text);
    case 'credential':
      return true;
  }
}

/** Applies {@link isCredentialText} to a string or an array (of arrays) of them. Past the depth cap it fails closed, like the scan. */
function holdsCredentialText(kind: NameKind, value: unknown, depth = 0): boolean {
  if (typeof value === 'string') return isCredentialText(kind, value);
  if (!Array.isArray(value)) return false;
  return depth > MAX_SCAN_DEPTH || value.some((v) => holdsCredentialText(kind, v, depth + 1));
}

/** Properties that hold the name, and the value, of a `{name, value}` row. */
const ROW_LABEL_KEYS = /^(key|name|header|header[-_]?name)$/i;
const ROW_VALUE_KEYS = /^values?$/i;

function isCredentialRow(entries: Array<[string, unknown]>): boolean {
  const kinds = new Set(entries.flatMap(([k, v]) => (ROW_LABEL_KEYS.test(k) && typeof v === 'string' ? [nameKind(v)] : [])));
  return entries.some(([k, v]) => ROW_VALUE_KEYS.test(k) && [...kinds].some((kind) => holdsCredentialText(kind, v)));
}

/**
 * A `[name, value]` pair. Only meaningful for an element of another array, as in
 * `Object.entries` output: on its own, `['password', 'email']` is a list of names.
 */
function isCredentialPair(value: unknown): boolean {
  return Array.isArray(value) && value.length === 2 && typeof value[0] === 'string' && holdsCredentialText(nameKind(value[0]), value[1]);
}

const JSON_SCHEMA_TYPES = new Set(['string', 'number', 'integer', 'boolean', 'object', 'array', 'null']);

/**
 * True when `key` names cookies and `value` is an object, or a list of them, with a
 * cookie in it that may identify someone. Cookie names (`sid`) say nothing about
 * the secret they hold, so every cookie counts except known preferences. A JSON
 * schema node that describes cookies is not a container.
 */
function isCookieContainer(key: string, value: unknown): boolean {
  if (singular(keySegments(key).at(-1) ?? '') !== 'cookie') return false;
  return (Array.isArray(value) ? value : [value]).some((item) => {
    if (item === null || typeof item !== 'object' || Array.isArray(item)) return false;
    const cookies = item as Record<string, unknown>;
    if (typeof cookies.type === 'string' && JSON_SCHEMA_TYPES.has(cookies.type)) return false;
    if (typeof cookies.name === 'string' && typeof cookies.value === 'string') return isCredentialCookie(cookies.name, [cookies.value]);
    return Object.entries(cookies).some(([name, v]) => isCredentialCookie(name, Array.isArray(v) ? v : [v]));
  });
}

/**
 * True when `value` — an object or array field value — contains a credential
 * anywhere inside it. A nested leaf is a credential when its KEY names one and
 * it holds literal text (directly or in an array), or when its string VALUE
 * matches `looksLikeSecretLeaf`. In a `{key, value}`, `{name, value}` or
 * `{header, value}` row, and in a list of `[name, value]` pairs, the text of the
 * first is the name of the second. In a cookies object every cookie counts, except
 * known preferences.
 *
 * Numbers and booleans under a sensitive key are deliberately NOT credentials:
 * they are limits and flags (`tokenLimit: 4096`) far more often. Neither is text
 * that is only a `{{variable}}`: it names a value and does not contain it.
 *
 * The top-level manifest field name is deliberately NOT fed to the key gate:
 * `tokenLimit`, `secretName`, and friends are ordinary config, and the manifest
 * input TYPE is already the authoritative gate for real secret fields.
 *
 * Cycle-safe; fails CLOSED past {@link MAX_SCAN_DEPTH} so adversarial nesting
 * cannot smuggle a credential past the check.
 */
export function containsNestedSecret(
  value: unknown,
  looksLikeSecretLeaf: (s: string) => boolean,
  seen: WeakSet<object> = new WeakSet(),
  depth = 0,
): boolean {
  if (depth > MAX_SCAN_DEPTH) return true;
  if (typeof value === 'string') {
    // `Bearer {{secrets.api}}` and a dotted path look like a bearer token and a JWT.
    // A credential pasted between the braces is still one, and has no path steps.
    const variables = variablesOnly(value);
    return variables ? variables.some((v) => (v.includes('.') ? v.startsWith('eyJ') : looksLikeSecretLeaf(v))) : looksLikeSecretLeaf(value);
  }
  if (value === null || typeof value !== 'object') return false;
  // A true back-edge is not itself a credential; break the cycle.
  if (seen.has(value)) return false;
  seen.add(value);
  if (Array.isArray(value)) return value.some((v) => isCredentialPair(v) || containsNestedSecret(v, looksLikeSecretLeaf, seen, depth + 1));
  const entries = Object.entries(value);
  if (isCredentialRow(entries)) return true;
  for (const [k, v] of entries) {
    if (holdsCredentialText(nameKind(k), v)) return true;
    if (isCookieContainer(k, v)) return true;
    if (containsNestedSecret(v, looksLikeSecretLeaf, seen, depth + 1)) return true;
  }
  return false;
}
