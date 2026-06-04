export type SizeHintDTO = {
    kind: 'fixed';
    chars: number;
} | {
    kind: 'echoInput';
} | {
    kind: 'unknown';
};
export type ComponentCostContractDTO = {
    kind: 'agent';
    modelFrom: {
        handleInput: string;
    };
    promptInputs: readonly string[];
    iterationsFrom: string;
    expectedIterations: number;
    toolGrowthFactor: number;
    cacheableInputs?: readonly string[];
    providerCacheable?: 'anthropic-explicit' | 'none';
} | {
    kind: 'llmHandle';
    modelFrom: string;
} | {
    kind: 'tool';
    outputSize: SizeHintDTO;
} | {
    kind: 'passthrough';
    outputSize: SizeHintDTO;
} | {
    kind: 'apiCall';
    pricePerCallMicros: string;
    outputSize: SizeHintDTO;
} | {
    kind: 'llmCall';
    modelFrom: {
        handleInput: string;
    };
    promptInputs?: readonly string[];
    schemaInput?: string;
    retryFactor?: number;
} | {
    kind: 'dbCall';
    outputSize: SizeHintDTO;
} | {
    kind: 'embeddingCall';
    modelFrom: string;
    outputSize: SizeHintDTO;
} | {
    kind: 'ragCall';
    modelFrom: string;
    outputSize: SizeHintDTO;
} | {
    kind: 'loop';
    itemsInput: string;
    itemsPath: string;
    bodyVertexEndIdInput: string;
    defaultIterations: number;
};
