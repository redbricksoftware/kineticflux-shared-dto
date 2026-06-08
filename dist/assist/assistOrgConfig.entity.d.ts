import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { AssistModeENUM } from '../shared/enums/assistMode.enum.js';
import { AssistProviderENUM } from '../shared/enums/assistProvider.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
export declare class AssistOrgConfig {
    organizationId: string;
    organization: Relation<Organization>;
    provider: AssistProviderENUM;
    modelId: string;
    apiKeySecretRefId: string | null;
    baseUrl: string | null;
    autonomyMaxSelfDrivenRuns: number | null;
    autonomyMaxLoopWallClockMs: number | null;
    updatedByUserId: string | null;
    standardFields: StandardFields;
}
export declare class UpdateAssistOrgConfigDTO {
    /**
     * Requested mode transition. The value is not interpreted by the DTO itself —
     * the svc service layer owns the transition-matrix validation and side-effects
     * (e.g. key provisioning, scope changes). Invalid transitions are rejected at
     * the service layer, not here.
     */
    mode?: AssistModeENUM;
    provider?: AssistProviderENUM;
    modelId?: string;
    apiKey?: string;
    baseUrl?: string;
    autonomyMaxSelfDrivenRuns?: number | null;
    autonomyMaxLoopWallClockMs?: number | null;
}
export declare class AssistOrgConfigViewDTO {
    mode: AssistModeENUM;
    provider: AssistProviderENUM | null;
    modelId: string | null;
    hasApiKey: boolean;
    updatedAt: string | null;
    baseUrl: string | null;
    autonomyMaxSelfDrivenRuns: number | null;
    autonomyMaxLoopWallClockMs: number | null;
}
