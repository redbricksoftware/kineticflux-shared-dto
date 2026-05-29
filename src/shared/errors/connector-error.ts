import { ConnectorErrorCodeENUM } from '../enums/connectorErrorCode.enum.js';
import { KFError, KFErrorJSON } from './kf-error.js';

export const CONNECTOR_DEFAULT_RETRYABLE: Record<ConnectorErrorCodeENUM, boolean> = {
  [ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED]: false,
  [ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED]: true,
  [ConnectorErrorCodeENUM.CONNECTOR_NETWORK_ERROR]: true,
  [ConnectorErrorCodeENUM.CONNECTOR_API_ERROR]: false,
  [ConnectorErrorCodeENUM.CONNECTOR_WEBHOOK_SIGNATURE_INVALID]: false,
};

export class ConnectorError extends KFError {
  readonly code: ConnectorErrorCodeENUM;
  readonly vendor: string;
  readonly vendorError?: string;
  readonly retryAfterMs?: number;

  constructor(
    code: ConnectorErrorCodeENUM,
    vendor: string,
    message: string,
    opts?: {
      retryable?: boolean;
      userMessage?: string;
      vendorError?: string;
      retryAfterMs?: number;
    },
  ) {
    super(message, {
      retryable: opts?.retryable ?? CONNECTOR_DEFAULT_RETRYABLE[code],
      userMessage: opts?.userMessage,
    });
    this.code = code;
    this.vendor = vendor;
    this.vendorError = opts?.vendorError;
    this.retryAfterMs = opts?.retryAfterMs;
  }

  override toJSON(): KFErrorJSON & { vendor: string; vendorError?: string; retryAfterMs?: number } {
    return {
      ...super.toJSON(),
      vendor: this.vendor,
      vendorError: this.vendorError,
      retryAfterMs: this.retryAfterMs,
    };
  }
}
