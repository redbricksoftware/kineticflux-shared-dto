import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { ZendeskOAuth2CredentialsDTO } from '../../src/connectors/credentials/zendesk-oauth2-credentials.dto.js';

const VALID_BASE = {
  subdomain: 'acmedev',
  accessToken: 'a1b2c3d4e5f6a1b2c3d4',
  refreshToken: 'r1s2t3u4v5w6r1s2t3u4',
};

describe('ZendeskOAuth2CredentialsDTO', () => {
  it('passes with all required fields present', () => {
    const dto = plainToInstance(ZendeskOAuth2CredentialsDTO, VALID_BASE);
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('fails when refreshToken is missing', () => {
    const { refreshToken: _removed, ...withoutRefresh } = VALID_BASE;
    const dto = plainToInstance(ZendeskOAuth2CredentialsDTO, withoutRefresh);
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('refreshToken');
  });

  it('fails when refreshToken is too short (< 20 chars)', () => {
    const dto = plainToInstance(ZendeskOAuth2CredentialsDTO, { ...VALID_BASE, refreshToken: 'tooshort' });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('refreshToken');
  });

  it('fails when refreshToken is too long (> 4096 chars)', () => {
    const dto = plainToInstance(ZendeskOAuth2CredentialsDTO, { ...VALID_BASE, refreshToken: 'x'.repeat(4097) });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('refreshToken');
  });

  it('passes with refreshToken exactly at minimum length (20)', () => {
    const dto = plainToInstance(ZendeskOAuth2CredentialsDTO, { ...VALID_BASE, refreshToken: 'x'.repeat(20) });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('fails when subdomain is missing', () => {
    const { subdomain: _removed, ...withoutSubdomain } = VALID_BASE;
    const dto = plainToInstance(ZendeskOAuth2CredentialsDTO, withoutSubdomain);
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    const keys = errors.map((e) => e.property);
    expect(keys).toContain('subdomain');
  });
});
