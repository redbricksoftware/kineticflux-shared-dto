// Not from the root of the package: the light entry /upgrade loads this file.
import { InputTypeENUM } from '../../shared/enums/inputType.enum.js';
// ---------------------------------------------------------------------------
// Memoized Set view of options arrays for O(1) membership checks
// ---------------------------------------------------------------------------
const optionSetCache = new WeakMap();
/**
 * Memoized Set view of an options array for O(1) membership checks.  Keyed by
 * the (immutable) options array identity carried on the manifest input, so the
 * Set is built at most once per manifest version — not on every validation call.
 */
export function allowedOptionSet(options) {
    let s = optionSetCache.get(options);
    if (!s) {
        s = new Set(options);
        optionSetCache.set(options, s);
    }
    return s;
}
/**
 * Compute the effective allowed-values list for a DROPDOWN/TAB input given
 * the data values present on the node. Returns:
 *   - `null` when loadOptions.activeWhen matches (any non-empty string is
 *     acceptable; the option list is dynamically loaded by svc).
 *   - the per-dep list from optionsByDep when dependsOn[0]'s value is a key.
 *   - input.options otherwise.
 *
 * Mirrors LoadOptionsService.invoke()'s activeWhen semantics (every key
 * matches) and LlmComponent's optionsByDep keying (dependsOn[0]). When this
 * helper diverges from those, the save-time validator will reject values
 * the runtime / load path actually accepts.
 */
function effectiveDropdownAllowed(input, data) {
    if (input.type !== InputTypeENUM.DROPDOWN) {
        // TAB has no optionsByDep/loadOptions today — fall through to its options.
        return input.options;
    }
    const dd = input;
    if (dd.loadOptions) {
        const aw = dd.loadOptions.activeWhen;
        const activeWhenMatches = !aw || Object.entries(aw).every(([k, v]) => data[k] === v);
        if (activeWhenMatches)
            return null;
    }
    if (dd.optionsByDep && dd.dependsOn && dd.dependsOn.length > 0) {
        const depKey = dd.dependsOn[0];
        // depKey is in-bounds (length > 0), but the array index is typed `| undefined`.
        if (depKey !== undefined) {
            const depVal = data[depKey];
            if (typeof depVal === 'string' && Object.prototype.hasOwnProperty.call(dd.optionsByDep, depVal)) {
                // hasOwnProperty guarantees the key, but the index read is typed
                // `| undefined`; coalesce to null (the absent-options sentinel).
                return dd.optionsByDep[depVal] ?? null;
            }
        }
    }
    return dd.options;
}
/**
 * Runtime mirror of svc's `validateInputValues` from Spec C.5. The executor
 * calls this before invoking `Component.build()` to enforce manifest input
 * contracts at run-time (svc's compile-time validator runs at save-time).
 */
export function validateInputValuesAgainstManifest(values, manifest, nodeId = '<runtime>') {
    const errors = [];
    // Unknown input names are dropped silently — see §4 of the component-lifecycle spec.
    // The executor never propagates extra inputs to the component build.
    for (const input of manifest.inputs) {
        if (input.type === InputTypeENUM.HANDLE)
            continue;
        // Input-level activeWhen skips ALL completeness checks (required-ness AND
        // type-shape) for the inactive branch — the canvas hides the row, the user
        // can't have entered a value, and the runtime won't read it. Mirrors svc's
        // save-time validator (flowGraph.validator.ts:286) so save and runtime
        // agree on which inputs are required.
        const aw = input.activeWhen;
        if (aw && !Object.entries(aw).every(([k, v]) => values[k] === v))
            continue;
        const value = values[input.name];
        const isMissing = value === undefined || value === '';
        const required = 'required' in input && input.required === true;
        if (isMissing) {
            if (required) {
                errors.push({ code: 'MISSING_REQUIRED_INPUT', nodeId, inputName: input.name });
            }
            continue;
        }
        switch (input.type) {
            case InputTypeENUM.STRING:
            case InputTypeENUM.MULTILINE_STRING:
                if (typeof value !== 'string') {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'string' });
                }
                break;
            case InputTypeENUM.SECRET:
            case InputTypeENUM.SECRET_FILE:
                if (typeof value !== 'string') {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'secretRefId' });
                }
                break;
            case InputTypeENUM.BOOLEAN:
                if (typeof value !== 'boolean') {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'boolean' });
                }
                break;
            case InputTypeENUM.INTEGER:
                if (typeof value !== 'number' || !Number.isInteger(value)) {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'integer' });
                }
                break;
            case InputTypeENUM.DROPDOWN:
            case InputTypeENUM.TAB: {
                const allowed = effectiveDropdownAllowed(input, values);
                if (allowed === null)
                    break; // loadOptions active — any non-empty string acceptable
                // Check membership against the option set without lying to the type
                // system (`value as string`): widen the Set to `unknown` so a
                // non-string value simply misses and reports INVALID_ENUM_VALUE.
                // (audit: validateInputValuesAgainstManifest.ts:127)
                if (!allowedOptionSet(allowed).has(value)) {
                    errors.push({
                        code: 'INVALID_ENUM_VALUE', nodeId, inputName: input.name,
                        value: typeof value === 'string' ? value : JSON.stringify(value),
                        allowed: [...allowed],
                    });
                }
                break;
            }
            case InputTypeENUM.MULTISELECT: {
                const opts = input.options;
                if (!Array.isArray(value)) {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'string[]' });
                }
                else {
                    const allowed = allowedOptionSet(opts);
                    for (const v of value) {
                        if (!allowed.has(v)) {
                            errors.push({
                                code: 'INVALID_ENUM_VALUE', nodeId, inputName: input.name,
                                value: String(v), allowed: [...opts],
                            });
                        }
                    }
                }
                break;
            }
            case InputTypeENUM.DATA:
                // Any JSON value, as svc and the canvas allow. Which shape a component needs
                // is up to its inputSchema, which runs next.
                if (typeof value === 'function' || typeof value === 'symbol') {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'json' });
                }
                break;
            // HANDLE is handled above (continue at the top of the loop), so TS has
            // already narrowed it out of input.type here — no arm for it.
            //
            // The three structured-config inputs below get a SHALLOW shape check only
            // (added 2026-05-31), mirroring svc's flowGraph.validator.ts. Their values
            // come from structured canvas controls (CONNECTOR_INSTANCE picker → id
            // string; JSON_SCHEMA builder → object; DATA_MAPPER_CONFIG modal →
            // object), so this is a no-op for UI-authored flows; it fails fast at the
            // runtime boundary on a corrupt value before Component.build() runs. DEEP
            // semantics are delegated to the consumer, NOT duplicated here:
            // CONNECTOR_INSTANCE existence + vendor + org-scope via
            // ctx.connectorInstanceResolver; JSON_SCHEMA / DATA_MAPPER_CONFIG validity
            // inside the consuming component's build().
            case InputTypeENUM.CONNECTOR_INSTANCE:
                if (typeof value !== 'string') {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'connectorInstanceId' });
                }
                break;
            case InputTypeENUM.JSON_SCHEMA:
            case InputTypeENUM.DATA_MAPPER_CONFIG:
                if (value === null || typeof value !== 'object' || Array.isArray(value)) {
                    errors.push({ code: 'INVALID_TYPE', nodeId, inputName: input.name, expected: 'object' });
                }
                break;
            // TABLE was dropped in C.5 and is not actively used; no value-shape
            // contract, so left intentionally unvalidated. The default-less switch
            // keeps switch-exhaustiveness firing if a NEW InputType is added.
            case InputTypeENUM.TABLE:
                break;
        }
    }
    return errors;
}
