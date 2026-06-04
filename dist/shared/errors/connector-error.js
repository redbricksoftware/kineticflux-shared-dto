import { ConnectorErrorCodeENUM } from '../enums/connectorErrorCode.enum.js';
import { KFError } from './kf-error.js';
export const CONNECTOR_DEFAULT_RETRYABLE = {
    [ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED]: false,
    [ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED]: true,
    [ConnectorErrorCodeENUM.CONNECTOR_NETWORK_ERROR]: true,
    [ConnectorErrorCodeENUM.CONNECTOR_API_ERROR]: false,
    [ConnectorErrorCodeENUM.CONNECTOR_WEBHOOK_SIGNATURE_INVALID]: false,
};
export class ConnectorError extends KFError {
    code;
    vendor;
    vendorError;
    retryAfterMs;
    constructor(code, vendor, message, 
    // Optionals accept `| undefined` so callers compiling under
    // `exactOptionalPropertyTypes` (e.g. runner connectors' `<vendor>.errors.ts`,
    // which pass `vendorError: safeStringify(...) ?? undefined`) can hand us a
    // `T | undefined` value — undefined is treated as "absent" here.
    opts) {
        super(message, {
            retryable: opts?.retryable ?? CONNECTOR_DEFAULT_RETRYABLE[code],
            userMessage: opts?.userMessage,
        });
        this.code = code;
        this.vendor = vendor;
        this.vendorError = opts?.vendorError;
        this.retryAfterMs = opts?.retryAfterMs;
    }
    toJSON() {
        return {
            ...super.toJSON(),
            vendor: this.vendor,
            vendorError: this.vendorError,
            retryAfterMs: this.retryAfterMs,
        };
    }
}
