import { Relation } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { Organization } from '../auth/organization.entity';
import { SecretRef } from '../secrets/secretRef.entity';
import { Connector } from './connector.entity';
import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum';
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
    standardFields: StandardFields;
}
