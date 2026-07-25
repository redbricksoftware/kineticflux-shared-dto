import { z, type ZodTypeAny } from 'zod';
import { FlowIoTypeENUM } from '../enums/flowIo.enum.js';
import type { FlowIoFieldDTO } from '../../runs/flowInterface.dto.js';
/**
 * Single source of truth for the flow I/O type vocabulary (FLOWIO-TYPES).
 * Case-insensitive + alias-tolerant; THROWS on anything it can't map so
 * malformed interfaces fail loudly instead of validating as `z.unknown()`.
 */
export declare function normalizeFlowIoType(type: unknown, fieldName?: string): FlowIoTypeENUM;
/** Map one FlowIoField to a coercive Zod schema (single source of truth for runner + svc). */
export declare function flowIoFieldToZod(field: FlowIoFieldDTO): ZodTypeAny;
/** Build an object schema from a flow's declared input fields. */
export declare function flowInterfaceInputsToZod(inputs: readonly FlowIoFieldDTO[]): z.ZodObject<Record<string, ZodTypeAny>>;
