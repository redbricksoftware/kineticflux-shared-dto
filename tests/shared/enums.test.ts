import {
  ConnectorEnvironmentENUM,
  CredentialTestStatusENUM,
  WebhookDirectionENUM,
} from '../../src/shared/enums/index.js';

describe('connector enums', () => {
  it('ConnectorEnvironmentENUM has SANDBOX and PRODUCTION', () => {
    expect(ConnectorEnvironmentENUM.SANDBOX).toBe('SANDBOX');
    expect(ConnectorEnvironmentENUM.PRODUCTION).toBe('PRODUCTION');
  });

  it('CredentialTestStatusENUM has VERIFIED and FAILED only (untested instances carry null)', () => {
    expect(CredentialTestStatusENUM.VERIFIED).toBe('VERIFIED');
    expect(CredentialTestStatusENUM.FAILED).toBe('FAILED');
    expect(Object.values(CredentialTestStatusENUM)).toEqual(['VERIFIED', 'FAILED']);
  });
});

describe('WebhookDirectionENUM (L15)', () => {
  it('keeps lowercase wire values to preserve the existing webhook_deliveries.direction contract', () => {
    // UPPERCASE keys per enum convention; lowercase values are intentional — they
    // are the persisted column data + serialized API-contract values.
    expect(WebhookDirectionENUM.INBOUND).toBe('inbound');
    expect(WebhookDirectionENUM.OUTBOUND).toBe('outbound');
    expect(Object.values(WebhookDirectionENUM)).toEqual(['inbound', 'outbound']);
  });
});
