export declare class SetModelPriceDTO {
    inputMicroCentsPerToken: string;
    outputMicroCentsPerToken: string;
    cacheWriteMicroCentsPerToken: string;
    cacheReadMicroCentsPerToken: string;
    currency?: string;
}
export declare class ModelPriceRowDTO {
    id: string;
    modelId: string;
    inputMicroCentsPerToken: string;
    outputMicroCentsPerToken: string;
    cacheWriteMicroCentsPerToken: string;
    cacheReadMicroCentsPerToken: string;
    currency: string;
    effectiveFrom: string;
    effectiveTo: string | null;
}
export declare class ModelPriceHistoryDTO {
    items: ModelPriceRowDTO[];
    nextCursor: string | null;
}
