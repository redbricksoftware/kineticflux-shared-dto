export declare class CreateModelDTO {
    llmId: string;
    slug: string;
    displayName: string;
}
declare const UpdateModelDTO_base: import("@nestjs/common").Type<Partial<Omit<CreateModelDTO, "slug" | "llmId">>>;
/**
 * Patch DTO for an existing model. Identity fields (llmId, slug) are omitted
 * because a model cannot be reassigned to a different LLM or renamed after creation.
 */
export declare class UpdateModelDTO extends UpdateModelDTO_base {
}
export declare class ModelRowDTO {
    id: string;
    llmId: string;
    slug: string;
    displayName: string;
    isActive: boolean;
    retiredAt: string | null;
}
export {};
