import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { Organization } from '../auth/organization.entity.js';
import { SecretRef } from '../secrets/secretRef.entity.js';
import { Connector } from './connector.entity.js';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorEnvironmentENUM } from '../shared/enums/connectorEnvironment.enum.js';
import { CredentialTestStatusENUM } from '../shared/enums/credentialTestStatus.enum.js';
export declare class ConnectorInstance {
    connectorInstanceId: string;
    organizationId: string;
    organization: Relation<Organization>;
    connectorId: string;
    connector: Relation<Connector>;
    name: string;
    secretRefId: string | null;
    authType: ConnectorAuthTypeENUM | null;
    secretRef: Relation<SecretRef> | null;
    enabled: boolean;
    lastUsedAt: Date | null;
    metadata: Record<string, unknown> | null;
    environment: ConnectorEnvironmentENUM;
    lastTestStatus: CredentialTestStatusENUM | null;
    lastTestedAt: Date | null;
    standardFields: StandardFields;
}
