import { VERTEX_SAMPLE_OUTPUTS_KEY, type VertexOutputSampleDTO } from '../components/component-sample.dto.js';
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
export declare const LOCKED_INPUT_TYPES: ReadonlySet<InputTypeENUM>;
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
export declare const RESERVED_NODE_DATA_KEYS: ReadonlySet<string>;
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
export declare function isServerAuthoritativeStrip(kind: TemplateFieldKind): boolean;
export interface VertexSampleScrubResult {
    /** Entries safe to ship: hand-authored (USER_PASTED) only. */
    retained: VertexOutputSampleDTO[];
    /** Entries dropped for carrying real run data (or for being unrecognizable). */
    removedCount: number;
    /** True when the stored value must be rewritten (or deleted, when `retained` is empty). */
    changed: boolean;
}
/**
 * Split a stored `__sampleOutputs` value into what may ship and what may not.
 * Pure; never mutates the input array or its entries.
 *
 * A non-array value is malformed — no shape can be trusted, so the caller is
 * told to drop the key entirely (`changed: true`, empty `retained`).
 */
export declare function scrubVertexSamplesForTemplate(value: unknown): VertexSampleScrubResult;
/** Re-exported so consumers get the key and its handling rule from one import. */
export { VERTEX_SAMPLE_OUTPUTS_KEY };
/**
 * True when a NESTED property key names a credential. Splits on camelCase,
 * underscore/hyphen, and letter↔digit boundaries, then compares each segment
 * exactly — so `monkey`, `keywords`, and `apikeyboard` never match.
 */
export declare function isSensitiveNestedKey(key: string): boolean;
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
export declare function containsNestedSecret(value: unknown, looksLikeSecretLeaf: (s: string) => boolean, seen?: WeakSet<object>, depth?: number): boolean;
