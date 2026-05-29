import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  ApiKeyRowDTO,
  CreateOrgApiKeyDTO,
  OrgApiKeyIssuedDTO,
} from '../../src/token-svc/apiKey.dto.js';
import { TokenApiKeyScopeENUM } from '../../src/shared/enums/tokenApiKeyScope.enum.js';

describe('ApiKey DTOs', () => {
  it('CreateOrgApiKeyDTO requires a name', () => {
    const ok = plainToInstance(CreateOrgApiKeyDTO, { name: 'primary' });
    expect(validateSync(ok)).toHaveLength(0);
    const bad = plainToInstance(CreateOrgApiKeyDTO, { name: '' });
    expect(validateSync(bad).length).toBeGreaterThan(0);
  });

  it('OrgApiKeyIssuedDTO carries plaintext', () => {
    const issued: OrgApiKeyIssuedDTO = {
      id: 'aa',
      keyPrefix: 'tok_live_AB',
      plaintext: 'tok_live_ABCDEFGHIJKLMNOPQRSTUVWXYZ012345',
      name: 'primary',
      scope: TokenApiKeyScopeENUM.ORG,
      createdAt: '2026-05-09T00:00:00.000Z',
    };
    expect(issued.plaintext.startsWith('tok_live_')).toBe(true);
  });

  it('ApiKeyRowDTO never carries plaintext', () => {
    const row: ApiKeyRowDTO = {
      id: 'aa',
      orgId: 'oo',
      name: 'primary',
      keyPrefix: 'tok_live_AB',
      scope: TokenApiKeyScopeENUM.ORG,
      lastUsedAt: null,
      revokedAt: null,
      createdAt: '2026-05-09T00:00:00.000Z',
    };
    expect('plaintext' in row).toBe(false);
  });
});
