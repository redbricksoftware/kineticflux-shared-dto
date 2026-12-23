import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { SecretKindENUM } from '../shared/enums/secretKind.enum.js';
import { SecretMadeForENUM } from '../shared/enums/secretMadeFor.enum.js';
import { SecretRefMigrationStateENUM } from '../shared/enums/secretRefMigrationState.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
export declare class SecretRef {
    secretRefId: string;
    organizationId: string;
    organization: Relation<Organization>;
    name: string;
    kind: SecretKindENUM;
    madeFor?: SecretMadeForENUM | null;
    vaultPath: string;
    isActive: boolean;
    allowedOnAgents?: boolean;
    standardFields: StandardFields;
    wrappedDek?: string;
    kekVersion?: number;
    pendingKvDestroyVersion?: number | null;
    migrationState: SecretRefMigrationStateENUM;
}
