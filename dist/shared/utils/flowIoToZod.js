import { z } from 'zod';
import { FlowIoTypeENUM } from '../enums/flowIo.enum.js';
/** Map one FlowIoField to a coercive Zod schema (single source of truth for runner + svc). */
export function flowIoFieldToZod(field) {
    let base;
    switch (field.type) {
        case FlowIoTypeENUM.STRING:
            base = z.coerce.string();
            break;
        case FlowIoTypeENUM.NUMBER:
            base = z.coerce.number().refine((v) => !Number.isNaN(v), { message: 'must be a number' });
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
            base = z.unknown();
    }
    if (field.default !== undefined)
        base = base.default(field.default);
    if (!field.required && field.default === undefined)
        base = base.optional();
    return base;
}
/** Build an object schema from a flow's declared input fields. */
export function flowInterfaceInputsToZod(inputs) {
    const shape = {};
    for (const f of inputs)
        shape[f.name] = flowIoFieldToZod(f);
    return z.object(shape);
}
