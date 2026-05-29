import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
export declare class OrgVaultRecoveryShare {
    shareId: string;
    organizationId: string;
    organization: Relation<Organization>;
    shareIndex: number;
    totalShares: number;
    threshold: number;
    holderHint?: string;
    createdAt: Date;
}
