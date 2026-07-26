import { z, type ZodTypeAny } from 'zod';
import { FlowIoTypeENUM } from '../enums/flowIo.enum.js';
import type { FlowIoFieldDTO } from '../../runs/flowInterface.dto.js';
export declare const FLOW_IO_TYPE_ALIASES: Readonly<Record<string, FlowIoTypeENUM>>;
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
export declare function safeFlowIoTypeString(type: unknown): string;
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
