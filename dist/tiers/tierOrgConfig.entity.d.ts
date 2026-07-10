import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
/** Per-org tier-routing policy: which providers are eligible + whether the resolved model is disclosed to org users. Mirrors `AssistOrgConfig`'s 1:1-with-Organization shape. */
export declare class TierOrgConfig {
    organizationId: string;
    organization: Relation<Organization>;
    providerAllowlist: string[];
    modelDisclosure: boolean;
    updatedByUserId: string | null;
    standardFields: StandardFields;
}
export declare class UpdateTierOrgConfigDTO {
    providerAllowlist?: string[];
    modelDisclosure?: boolean;
}
export declare class TierOrgConfigViewDTO {
    providerAllowlist: string[];
    modelDisclosure: boolean;
    updatedAt: string | null;
}
