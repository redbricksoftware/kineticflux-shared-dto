import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum.js';
import { ConnectorEnvironmentENUM } from '../shared/enums/connectorEnvironment.enum.js';
import { CredentialTestStatusENUM } from '../shared/enums/credentialTestStatus.enum.js';
export declare class CreateConnectorInstanceDTO {
    connectorId: string;
    name: string;
    secretRefId?: string;
    credsJson?: Record<string, unknown>;
    authType?: ConnectorAuthTypeENUM;
    metadata?: Record<string, unknown>;
    environment: ConnectorEnvironmentENUM;
    lastTestStatus?: CredentialTestStatusENUM;
    lastTestedAt?: string;
}
export declare class UpdateConnectorInstanceDTO {
    name?: string;
    secretRefId?: string;
    enabled?: boolean;
    credsJson?: Record<string, unknown>;
    authType?: ConnectorAuthTypeENUM;
    metadata?: Record<string, unknown>;
    environment?: ConnectorEnvironmentENUM;
    lastTestStatus?: CredentialTestStatusENUM;
    lastTestedAt?: string;
    credsJsonPatch?: Record<string, unknown>;
}
export declare class ConnectorInstanceRowDTO {
    connectorInstanceId: string;
    organizationId: string;
    connectorId: string;
    connectorVendor: string;
    connectorDisplayName: string;
    connectorIcon: string | null;
    connectorStatus: ConnectorStatusENUM;
    connectorAllowedAuthTypes: ConnectorAuthTypeENUM[];
    name: string;
    secretRefId: string | null;
    authType: ConnectorAuthTypeENUM | null;
    enabled: boolean;
    lastUsedAt: string | null;
    createdAt: string;
    updatedAt: string;
    createdBy: string | null;
    environment: ConnectorEnvironmentENUM;
    lastTestStatus: CredentialTestStatusENUM | null;
    lastTestedAt: string | null;
    metadata: Record<string, unknown> | null;
}
