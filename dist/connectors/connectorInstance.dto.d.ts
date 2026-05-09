import { ConnectorStatusENUM } from '../shared/enums/connectorStatus.enum';
export declare class CreateConnectorInstanceDTO {
    connectorId: string;
    name: string;
    secretRefId?: string;
    metadata?: Record<string, unknown>;
}
export declare class UpdateConnectorInstanceDTO {
    name?: string;
    secretRefId?: string;
    enabled?: boolean;
    metadata?: Record<string, unknown>;
}
export declare class ConnectorInstanceRowDTO {
    connectorInstanceId: string;
    organizationId: string;
    connectorId: string;
    connectorVendor: string;
    connectorDisplayName: string;
    connectorIcon: string | null;
    connectorStatus: ConnectorStatusENUM;
    name: string;
    secretRefId: string | null;
    enabled: boolean;
    lastUsedAt: string | null;
    createdAt: string;
    updatedAt: string;
    createdBy: string | null;
}
