import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';
/** Self-service view of a user's personal Assist config. Never includes the key. */
export declare class AssistUserConfigViewDTO {
    provider: AssistProviderENUM | null;
    modelId: string | null;
    hasApiKey: boolean;
    baseUrl: string | null;
    updatedAt: string | null;
}
/** PATCH body for a user's own Assist config. All fields optional (partial update). */
export declare class UpdateAssistUserConfigDTO {
    provider?: AssistProviderENUM;
    modelId?: string;
    apiKey?: string;
    baseUrl?: string | null;
}
