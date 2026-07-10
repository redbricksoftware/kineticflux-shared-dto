/** The minimum capability every candidate in a tier-version must meet (validated at publish). */
export declare class CapabilityFloorDTO {
    minContextTokens: number;
    requiresToolCalling: boolean;
    requiresStructuredOutput: boolean;
    requiresStreaming: boolean;
    requiresVision: boolean;
}
