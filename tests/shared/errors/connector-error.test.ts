import {
  ConnectorError,
  CONNECTOR_DEFAULT_RETRYABLE,
} from '../../../src/shared/errors/connector-error.js';
import { ConnectorErrorCodeENUM } from '../../../src/shared/enums/connectorErrorCode.enum.js';
import { isKFError, KFError } from '../../../src/shared/errors/kf-error.js';

describe('ConnectorErrorCodeENUM', () => {
  it('covers every expected key', () => {
    expect(ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED).toBe('CONNECTOR_AUTH_FAILED');
    expect(ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED).toBe('CONNECTOR_RATE_LIMITED');
    expect(ConnectorErrorCodeENUM.CONNECTOR_NETWORK_ERROR).toBe('CONNECTOR_NETWORK_ERROR');
    expect(ConnectorErrorCodeENUM.CONNECTOR_API_ERROR).toBe('CONNECTOR_API_ERROR');
    expect(ConnectorErrorCodeENUM.CONNECTOR_WEBHOOK_SIGNATURE_INVALID).toBe(
      'CONNECTOR_WEBHOOK_SIGNATURE_INVALID',
    );
  });
});

describe('CONNECTOR_DEFAULT_RETRYABLE', () => {
  it('has an entry for every enum value', () => {
    for (const code of Object.values(ConnectorErrorCodeENUM)) {
      expect(CONNECTOR_DEFAULT_RETRYABLE).toHaveProperty(code);
    }
  });

  it('AUTH_FAILED is not retryable', () => {
    expect(CONNECTOR_DEFAULT_RETRYABLE[ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED]).toBe(false);
  });

  it('RATE_LIMITED is retryable', () => {
    expect(CONNECTOR_DEFAULT_RETRYABLE[ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED]).toBe(true);
  });

  it('NETWORK_ERROR is retryable', () => {
    expect(CONNECTOR_DEFAULT_RETRYABLE[ConnectorErrorCodeENUM.CONNECTOR_NETWORK_ERROR]).toBe(true);
  });

  it('API_ERROR is not retryable', () => {
    expect(CONNECTOR_DEFAULT_RETRYABLE[ConnectorErrorCodeENUM.CONNECTOR_API_ERROR]).toBe(false);
  });

  it('WEBHOOK_SIGNATURE_INVALID is not retryable', () => {
    expect(
      CONNECTOR_DEFAULT_RETRYABLE[ConnectorErrorCodeENUM.CONNECTOR_WEBHOOK_SIGNATURE_INVALID],
    ).toBe(false);
  });
});

describe('ConnectorError', () => {
  it('extends KFError', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED,
      'slack',
      'auth failed',
    );
    expect(err).toBeInstanceOf(KFError);
    expect(err).toBeInstanceOf(Error);
  });

  it('sets code and vendor', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_API_ERROR,
      'github',
      'api error',
    );
    expect(err.code).toBe(ConnectorErrorCodeENUM.CONNECTOR_API_ERROR);
    expect(err.vendor).toBe('github');
  });

  it('uses default retryable from code — AUTH_FAILED is false', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED,
      'slack',
      'bad creds',
    );
    expect(err.retryable).toBe(false);
  });

  it('uses default retryable from code — RATE_LIMITED is true', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED,
      'stripe',
      'rate limited',
    );
    expect(err.retryable).toBe(true);
  });

  it('uses default retryable from code — NETWORK_ERROR is true', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_NETWORK_ERROR,
      'salesforce',
      'network failure',
    );
    expect(err.retryable).toBe(true);
  });

  it('uses default retryable from code — API_ERROR is false', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_API_ERROR,
      'stripe',
      'unexpected api error',
    );
    expect(err.retryable).toBe(false);
  });

  it('uses default retryable from code — WEBHOOK_SIGNATURE_INVALID is false', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_WEBHOOK_SIGNATURE_INVALID,
      'github',
      'bad signature',
    );
    expect(err.retryable).toBe(false);
  });

  it('retryable override overrides default', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED,
      'slack',
      'auth failed',
      { retryable: true },
    );
    expect(err.retryable).toBe(true);
  });

  it('false retryable override overrides a true default', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED,
      'stripe',
      'rate limited',
      { retryable: false },
    );
    expect(err.retryable).toBe(false);
  });

  it('sets optional vendorError', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_API_ERROR,
      'github',
      'api error',
      { vendorError: 'Not Found' },
    );
    expect(err.vendorError).toBe('Not Found');
  });

  it('sets optional retryAfterMs', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED,
      'stripe',
      'rate limited',
      { retryAfterMs: 5000 },
    );
    expect(err.retryAfterMs).toBe(5000);
  });

  it('sets optional userMessage', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED,
      'slack',
      'internal message',
      { userMessage: 'Please reconnect your Slack account.' },
    );
    expect(err.userMessage).toBe('Please reconnect your Slack account.');
  });

  it('undefined optional fields when not provided', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_API_ERROR,
      'github',
      'api error',
    );
    expect(err.vendorError).toBeUndefined();
    expect(err.retryAfterMs).toBeUndefined();
    expect(err.userMessage).toBeUndefined();
  });

  it('passes isKFError guard', () => {
    const err = new ConnectorError(
      ConnectorErrorCodeENUM.CONNECTOR_NETWORK_ERROR,
      'salesforce',
      'network failure',
    );
    expect(isKFError(err)).toBe(true);
  });

  describe('toJSON', () => {
    it('includes vendor, vendorError, retryAfterMs when set', () => {
      const err = new ConnectorError(
        ConnectorErrorCodeENUM.CONNECTOR_RATE_LIMITED,
        'stripe',
        'rate limited',
        { vendorError: 'Too Many Requests', retryAfterMs: 3000, userMessage: 'Slow down' },
      );
      const json = err.toJSON();
      expect(json.vendor).toBe('stripe');
      expect(json.vendorError).toBe('Too Many Requests');
      expect(json.retryAfterMs).toBe(3000);
      expect(json.userMessage).toBe('Slow down');
    });

    it('includes base KFError fields', () => {
      const err = new ConnectorError(
        ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED,
        'slack',
        'bad creds',
      );
      const json = err.toJSON();
      expect(json.name).toBe('ConnectorError');
      expect(json.code).toBe(ConnectorErrorCodeENUM.CONNECTOR_AUTH_FAILED);
      expect(json.message).toBe('bad creds');
      expect(json.retryable).toBe(false);
    });

    it('does not include stack property', () => {
      const err = new ConnectorError(
        ConnectorErrorCodeENUM.CONNECTOR_API_ERROR,
        'github',
        'api error',
      );
      const json = err.toJSON() as unknown as Record<string, unknown>;
      expect(json).not.toHaveProperty('stack');
    });

    it('does not include cause property', () => {
      const err = new ConnectorError(
        ConnectorErrorCodeENUM.CONNECTOR_API_ERROR,
        'github',
        'api error',
      );
      const json = err.toJSON() as unknown as Record<string, unknown>;
      expect(json).not.toHaveProperty('cause');
    });

    it('vendorError and retryAfterMs are undefined when not set', () => {
      const err = new ConnectorError(
        ConnectorErrorCodeENUM.CONNECTOR_API_ERROR,
        'github',
        'api error',
      );
      const json = err.toJSON();
      expect(json.vendorError).toBeUndefined();
      expect(json.retryAfterMs).toBeUndefined();
    });
  });
});
