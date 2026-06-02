import { ConnectorAuthTypeENUM } from '../shared/enums/connectorAuthType.enum.js';
export declare class PreviewConnectorTestDTO {
    connectorId: string;
    credsJson?: Record<string, unknown>;
    metadata?: Record<string, unknown>;
    authType?: ConnectorAuthTypeENUM;
}
export declare class PreviewConnectorTestResultDTO {
    ok: boolean;
    message?: string;
}
