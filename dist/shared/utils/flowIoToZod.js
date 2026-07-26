import { z } from 'zod';
import { FlowIoTypeENUM } from '../enums/flowIo.enum.js';
// Null-prototype + frozen: a plain object literal would resolve inherited keys
// like '__proto__' (-> Object.prototype) and 'constructor' (-> Object) on lookup,
// so normalizeFlowIoType('__proto__') would return a truthy non-enum value and
// silently bypass the loud-fail contract. A null prototype has no such keys.
export const FLOW_IO_TYPE_ALIASES = Object.freeze(Object.assign(Object.create(null), {
    string: FlowIoTypeENUM.STRING,
    text: FlowIoTypeENUM.STRING,
    number: FlowIoTypeENUM.NUMBER,
    int: FlowIoTypeENUM.NUMBER,
    integer: FlowIoTypeENUM.NUMBER,
    float: FlowIoTypeENUM.NUMBER,
    boolean: FlowIoTypeENUM.BOOLEAN,
    bool: FlowIoTypeENUM.BOOLEAN,
    object: FlowIoTypeENUM.OBJECT,
    json: FlowIoTypeENUM.OBJECT,
    array: FlowIoTypeENUM.ARRAY,
    list: FlowIoTypeENUM.ARRAY,
    enum: FlowIoTypeENUM.ENUM,
}));
/**
 * Never-throwing string projection of a raw flow I/O `type` value, safe to embed
 * in an error message (FLOWIO-TYPES). `String(x)` throws TypeError when `x` is an
 * object whose `toString`/`valueOf` are both non-callable (e.g. `{toString:1,
 * valueOf:2}`) — this can't, since it never invokes either. Strings pass through
 * unchanged (callers own truncation); everything else goes through
 * `Object.prototype.toString`, which cannot throw regardless of the value's own
 * properties or prototype (kept uniform even for cases like Symbol, where
 * `String()` itself would not have thrown).
 */
export function safeFlowIoTypeString(type) {
    return typeof type === 'string' ? type : Object.prototype.toString.call(type);
}
/**
 * Single source of truth for the flow I/O type vocabulary (FLOWIO-TYPES).
 * Case-insensitive + alias-tolerant; THROWS on anything it can't map so
 * malformed interfaces fail loudly instead of validating as `z.unknown()`.
 */
export function normalizeFlowIoType(type, fieldName) {
    if (typeof type === 'string') {
        const hit = FLOW_IO_TYPE_ALIASES[type.trim().toLowerCase()];
        if (hit !== undefined)
            return hit;
    }
    const suffix = fieldName !== undefined ? ` on field '${fieldName}'` : '';
    throw new Error(`Unknown flow I/O type '${safeFlowIoTypeString(type)}'${suffix}`);
}
/** Map one FlowIoField to a coercive Zod schema (single source of truth for runner + svc). */
export function flowIoFieldToZod(field) {
    const type = normalizeFlowIoType(field.type, field.name);
    let base;
    switch (type) {
        case FlowIoTypeENUM.STRING:
            // accept strings; coerce number/boolean to string; REJECT object/array/null/undefined
            base = z.preprocess((v) => {
                if (v === undefined)
                    return undefined;
                return typeof v === 'number' || typeof v === 'boolean' ? String(v) : v;
            }, z.string());
            break;
        case FlowIoTypeENUM.NUMBER:
            base = z.preprocess((v) => {
                if (v === undefined)
                    return undefined;
                if (typeof v === 'number')
                    return v;
                if (typeof v === 'string') {
                    const t = v.trim();
                    if (t === '')
                        return NaN; // empty string is NOT 0
                    const n = Number(t);
                    return Number.isNaN(n) ? NaN : n;
                }
                return NaN; // null/boolean/object/array -> reject
            }, z.number().refine((n) => !Number.isNaN(n), { message: 'must be a number' }));
            break;
        case FlowIoTypeENUM.BOOLEAN:
            base = z.preprocess((v) => {
                if (typeof v === 'string') {
                    const s = v.trim().toLowerCase();
                    if (s === 'true' || s === '1')
                        return true;
                    if (s === 'false' || s === '0')
                        return false;
                }
                return v;
            }, z.boolean());
            break;
        case FlowIoTypeENUM.OBJECT:
            base = z.record(z.string(), z.unknown());
            break;
        case FlowIoTypeENUM.ARRAY:
            base = z.array(z.unknown());
            break;
        case FlowIoTypeENUM.ENUM: {
            const values = field.enumValues ?? [];
            if (values.length === 0)
                throw new Error(`ENUM field '${field.name}' has no enumValues`);
            base = z.enum(values);
            break;
        }
        default:
            // Defensive: normalizeFlowIoType() only returns a FlowIoTypeENUM member (or throws),
            // so this is not expected to hit today. Keep an explicit throw so a future enum member
            // added without a matching case fails loudly instead of degrading to z.unknown() — routed
            // through safeFlowIoTypeString so a hostile/unknown field.type can never itself throw here.
            throw new Error(`Unknown flow I/O type '${safeFlowIoTypeString(field.type)}' on field '${field.name}'`);
    }
    if (field.default !== undefined)
        base = base.prefault(field.default); // was .default()
    if (!field.required && field.default === undefined)
        base = base.optional();
    return base;
}
/** Build an object schema from a flow's declared input fields. */
export function flowInterfaceInputsToZod(inputs) {
    const shape = Object.create(null);
    for (const f of inputs)
        shape[f.name] = flowIoFieldToZod(f);
    return z.object({ ...shape });
}
