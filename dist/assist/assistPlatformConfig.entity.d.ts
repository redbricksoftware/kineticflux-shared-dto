import { AssistProviderENUM } from '../shared/enums/assistProvider.enum';
import { StandardFields } from '../shared/models/standardField.entity';
export declare class AssistPlatformConfig {
    assistPlatformConfigId: string;
    provider: AssistProviderENUM;
    modelId: string;
    apiKeyVaultPath: string | null;
    baseUrl: string | null;
    updatedByUserId: string | null;
    standardFields: StandardFields;
}
export declare class UpdateAssistPlatformConfigDTO {
    provider?: AssistProviderENUM;
    modelId?: string;
    apiKey?: string;
    baseUrl?: string;
}
export declare class AssistPlatformConfigViewDTO {
    provider: AssistProviderENUM | null;
    modelId: string | null;
    hasApiKey: boolean;
    updatedAt: string | null;
    baseUrl: string | null;
}
