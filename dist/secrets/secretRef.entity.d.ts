import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity';
import { SecretKindENUM } from '../shared/enums/secretKind.enum';
import { SecretRefMigrationStateENUM } from '../shared/enums/secretRefMigrationState.enum';
import { StandardFields } from '../shared/models/standardField.entity';
export declare class SecretRef {
    secretRefId: string;
    organizationId: string;
    organization: Relation<Organization>;
    name: string;
    kind: SecretKindENUM;
    vaultPath: string;
    isActive: boolean;
    standardFields: StandardFields;
    wrappedDek?: string;
    kekVersion?: number;
    migrationState: SecretRefMigrationStateENUM;
}
export declare class CreateSecretRefDTO {
    name: string;
    kind: SecretKindENUM;
    value: string;
}
export declare class UpdateSecretRefDTO {
    name?: string;
}
