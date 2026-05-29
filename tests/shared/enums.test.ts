import { ConnectorEnvironmentENUM, CredentialTestStatusENUM } from '../../src/shared/enums/index.js';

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
