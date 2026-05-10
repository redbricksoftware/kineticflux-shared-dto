import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { OrgVaultStatusENUM } from '../shared/enums/orgVaultStatus.enum';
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
    createdAt: Date;
}
