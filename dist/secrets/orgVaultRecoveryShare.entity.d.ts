import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
export declare class OrgVaultRecoveryShare {
    shareId: string;
    organizationId: string;
    organization: Relation<Organization>;
    shareIndex: number;
    totalShares: number;
    threshold: number;
    holderHint?: string;
    standardFields: StandardFields;
}
