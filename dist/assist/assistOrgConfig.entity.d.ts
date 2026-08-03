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
    /**
     * SVC-SEC-094 — persisted on `Organization`, not on this row (see
     * `Organization.assistDisallowUserByoKey` for why). Patched through the same
     * org-config route because that is the surface an org admin already uses to
     * govern Assist, and it is the sibling policy to `mode`.
     */
    disallowUserByoKey?: boolean;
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
    /** SVC-SEC-094 — read back from `Organization.assistDisallowUserByoKey`. */
    disallowUserByoKey: boolean;
}
