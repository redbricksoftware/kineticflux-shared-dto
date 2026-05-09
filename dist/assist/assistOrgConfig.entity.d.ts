import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { AssistModeENUM } from '../shared/enums/assistMode.enum';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum';
import { StandardFields } from '../shared/models/standardField.entity';
export declare class AssistOrgConfig {
    organizationId: string;
    organization: Relation<Organization>;
    provider: AssistProviderENUM;
    modelId: string;
    apiKeySecretRefId: string | null;
    baseUrl: string | null;
    updatedByUserId: string | null;
    standardFields: StandardFields;
}
export declare class UpdateAssistOrgConfigDTO {
    mode?: AssistModeENUM;
    provider?: AssistProviderENUM;
    modelId?: string;
    apiKey?: string;
    baseUrl?: string;
}
export declare class AssistOrgConfigViewDTO {
    mode: AssistModeENUM;
    provider: AssistProviderENUM | null;
    modelId: string | null;
    hasApiKey: boolean;
    updatedAt: string | null;
    baseUrl: string | null;
}
