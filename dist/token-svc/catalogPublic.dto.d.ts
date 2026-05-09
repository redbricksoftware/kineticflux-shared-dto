export declare class PublicLlmDTO {
    slug: string;
    displayName: string;
}
export declare class PublicModelPriceDTO {
    inputMicroCentsPerToken: string;
    outputMicroCentsPerToken: string;
    cacheWriteMicroCentsPerToken: string;
    cacheReadMicroCentsPerToken: string;
    currency: string;
    effectiveFrom: string;
}
export declare class PublicModelDTO {
    llm: string;
    slug: string;
    displayName: string;
    currentPrice: PublicModelPriceDTO;
}
