import type { ComponentManifestDTO } from '../../components/component.dto.js';
import type { ValidationError } from '../../validators/types.js';
/**
 * Memoized Set view of an options array for O(1) membership checks.  Keyed by
 * the (immutable) options array identity carried on the manifest input, so the
 * Set is built at most once per manifest version — not on every validation call.
 */
export declare function allowedOptionSet(options: readonly string[]): Set<string>;
/**
 * Runtime mirror of svc's `validateInputValues` from Spec C.5. The executor
 * calls this before invoking `Component.build()` to enforce manifest input
 * contracts at run-time (svc's compile-time validator runs at save-time).
 */
export declare function validateInputValuesAgainstManifest(values: Record<string, unknown>, manifest: ComponentManifestDTO, nodeId?: string): ValidationError[];
