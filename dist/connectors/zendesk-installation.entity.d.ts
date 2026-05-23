import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { Organization } from '../auth/organization.entity';
import { SecretRef } from '../secrets/secretRef.entity';
export declare class ZendeskInstallation {
    zendeskInstallationId: string;
    organizationId: string;
    organization: Relation<Organization>;
    subdomain: string;
    accessTokenRefId: string;
    accessTokenRef: Relation<SecretRef>;
    refreshTokenRefId: string;
    refreshTokenRef: Relation<SecretRef>;
    scopes: string;
    obtainedAt: Date;
    lastRefreshedAt: Date | null;
    standardFields: StandardFields;
}
