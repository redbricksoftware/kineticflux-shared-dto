import { z, type ZodTypeAny } from 'zod';
import type { FlowIoFieldDTO } from '../../runs/flowInterface.dto.js';
/** Map one FlowIoField to a coercive Zod schema (single source of truth for runner + svc). */
export declare function flowIoFieldToZod(field: FlowIoFieldDTO): ZodTypeAny;
/** Build an object schema from a flow's declared input fields. */
export declare function flowInterfaceInputsToZod(inputs: readonly FlowIoFieldDTO[]): z.ZodObject<Record<string, ZodTypeAny>>;
