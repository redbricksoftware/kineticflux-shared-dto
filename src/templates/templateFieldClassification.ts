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

