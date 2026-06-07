import { FlowIoTypeENUM } from '../shared/enums/flowIo.enum.js';
/** One declared input or output field of a flow's typed interface. */
export declare class FlowIoFieldDTO {
    name: string;
    type: FlowIoTypeENUM;
    required: boolean;
    description?: string;
    default?: unknown;
    enumValues?: string[];
}
/** A flow version's typed I/O signature, derived from its FlowInputTrigger. */
export declare class FlowInterfaceDTO {
    inputs: FlowIoFieldDTO[];
    outputs: FlowIoFieldDTO[];
    hash: string;
    callable: boolean;
}
