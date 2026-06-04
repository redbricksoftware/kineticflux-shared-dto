import { ConnectorErrorCodeENUM } from '../enums/connectorErrorCode.enum.js';
import { KFError, KFErrorJSON } from './kf-error.js';
export declare const CONNECTOR_DEFAULT_RETRYABLE: Record<ConnectorErrorCodeENUM, boolean>;
export declare class ConnectorError extends KFError {
    readonly code: ConnectorErrorCodeENUM;
    readonly vendor: string;
    readonly vendorError?: string;
    readonly retryAfterMs?: number;
    constructor(code: ConnectorErrorCodeENUM, vendor: string, message: string, opts?: {
        retryable?: boolean | undefined;
        userMessage?: string | undefined;
        vendorError?: string | undefined;
        retryAfterMs?: number | undefined;
    });
    toJSON(): KFErrorJSON & {
        vendor: string;
        vendorError?: string;
        retryAfterMs?: number;
    };
}
