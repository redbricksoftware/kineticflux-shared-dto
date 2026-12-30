/** A model's declared capabilities (from the catalog of the token service). */
export declare class ModelCapabilityDTO {
    maxContextTokens: number;
    supportsToolCalling: boolean;
    supportsStructuredOutput: boolean;
    supportsStreaming: boolean;
    supportsVision: boolean;
}
