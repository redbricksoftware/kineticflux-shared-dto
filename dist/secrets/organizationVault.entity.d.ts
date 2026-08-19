import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { OrgVaultStatusENUM } from '../shared/enums/orgVaultStatus.enum.js';
export declare class OrganizationVault {
    orgVaultId: string;
    organizationId: string;
    organization: Relation<Organization>;
    transitKeyName: string;
    kekVersion: number;
    status: OrgVaultStatusENUM;
    canaryCiphertext?: string;
    canaryExpected: string;
    vaultEntityId?: string;
    pendingCanaryCiphertext?: string;
    pendingKekVersion?: number;
    rotatedAt?: Date;
    sealedKDerived?: string;
    sealedKekVersion?: number;
    sealTransitKeyName?: string;
    autoUnsealEnabled: boolean;
    standardFields: StandardFields;
}
