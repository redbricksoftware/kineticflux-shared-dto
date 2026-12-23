export declare class PartialRunPreviewRequestDTO {
    targetVertexId: string;
}
export declare class PartialRunPreviewResponseDTO {
    reusable: string[];
    mustReExecute: string[];
    lastRunAt?: string;
    needsMaskedOutputs?: string[];
}
