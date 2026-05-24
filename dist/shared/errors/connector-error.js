"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectorError = exports.CONNECTOR_DEFAULT_RETRYABLE = void 0;
const connectorErrorCode_enum_1 = require("../enums/connectorErrorCode.enum");
const kf_error_1 = require("./kf-error");
exports.CONNECTOR_DEFAULT_RETRYABLE = {
    [connectorErrorCode_enum_1.ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED]: false,
    [connectorErrorCode_enum_1.ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED]: true,
    [connectorErrorCode_enum_1.ConnectorErrorCodeENUM.CONNECTOR_NETWORK_ERROR]: true,
    [connectorErrorCode_enum_1.ConnectorErrorCodeENUM.CONNECTOR_API_ERROR]: false,
    [connectorErrorCode_enum_1.ConnectorErrorCodeENUM.CONNECTOR_WEBHOOK_SIGNATURE_INVALID]: false,
};
class ConnectorError extends kf_error_1.KFError {
    code;
    vendor;
    vendorError;
    retryAfterMs;
    constructor(code, vendor, message, opts) {
        super(message, {
            retryable: opts?.retryable ?? exports.CONNECTOR_DEFAULT_RETRYABLE[code],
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
exports.ConnectorError = ConnectorError;
