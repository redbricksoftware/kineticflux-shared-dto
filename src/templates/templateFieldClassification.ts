// shared-dto/src/templates/templateFieldClassification.ts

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

/** Keys on `node.data` that are framework metadata, never component inputs. */
export const RESERVED_NODE_DATA_KEYS: ReadonlySet<string> = new Set(['componentId', 'componentVersion', 'errorPolicy']);
