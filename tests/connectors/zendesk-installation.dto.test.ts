import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateZendeskInstallationDTO } from '../../src/connectors/zendesk-installation.create.dto';
import { ZendeskInstallationDTO } from '../../src/connectors/zendesk-installation.dto';

describe('CreateZendeskInstallationDTO', () => {
  it('accepts a valid payload', async () => {
    const dto = plainToInstance(CreateZendeskInstallationDTO, {
      subdomain: 'acme',
      accessTokenRefId: '550e8400-e29b-41d4-a716-446655440000',
      refreshTokenRefId: '550e8400-e29b-41d4-a716-446655440001',
      scopes: 'read write',
      obtainedAt: '2026-05-22T12:00:00.000Z',
    });
    expect(await validate(dto)).toHaveLength(0);
  });

  it('rejects malformed subdomain', async () => {
    const dto = plainToInstance(CreateZendeskInstallationDTO, {
      subdomain: 'acme.evil.com',
      accessTokenRefId: '550e8400-e29b-41d4-a716-446655440000',
      refreshTokenRefId: '550e8400-e29b-41d4-a716-446655440001',
      scopes: 'read write',
      obtainedAt: '2026-05-22T12:00:00.000Z',
    });
    const errors = await validate(dto);
    expect(errors.some(e => e.property === 'subdomain')).toBe(true);
  });

  it('requires refreshTokenRefId (OAuth-only table)', async () => {
    const dto = plainToInstance(CreateZendeskInstallationDTO, {
      subdomain: 'acme',
      accessTokenRefId: '550e8400-e29b-41d4-a716-446655440000',
      scopes: 'read write',
      obtainedAt: '2026-05-22T12:00:00.000Z',
    });
    const errors = await validate(dto);
    expect(errors.some(e => e.property === 'refreshTokenRefId')).toBe(true);
  });

  it('rejects invalid accessTokenRefId UUID', async () => {
    const dto = plainToInstance(CreateZendeskInstallationDTO, {
      subdomain: 'acme',
      accessTokenRefId: 'not-a-uuid',
      refreshTokenRefId: '550e8400-e29b-41d4-a716-446655440001',
      scopes: 'read write',
      obtainedAt: '2026-05-22T12:00:00.000Z',
    });
    const errors = await validate(dto);
    expect(errors.some(e => e.property === 'accessTokenRefId')).toBe(true);
  });

  it('rejects invalid obtainedAt ISO8601', async () => {
    const dto = plainToInstance(CreateZendeskInstallationDTO, {
      subdomain: 'acme',
      accessTokenRefId: '550e8400-e29b-41d4-a716-446655440000',
      refreshTokenRefId: '550e8400-e29b-41d4-a716-446655440001',
      scopes: 'read write',
      obtainedAt: 'not-a-date',
    });
    const errors = await validate(dto);
    expect(errors.some(e => e.property === 'obtainedAt')).toBe(true);
  });
});

describe('ZendeskInstallationDTO', () => {
  it('has all required read fields', () => {
    const dto: ZendeskInstallationDTO = {
      zendeskInstallationId: '550e8400-e29b-41d4-a716-446655440000',
      organizationId: '550e8400-e29b-41d4-a716-446655440001',
      subdomain: 'acme',
      scopes: 'read write',
      obtainedAt: '2026-05-22T12:00:00.000Z',
      lastRefreshedAt: null,
      createdAt: '2026-05-22T12:00:00.000Z',
      updatedAt: '2026-05-22T12:00:00.000Z',
    };

    expect(dto.zendeskInstallationId).toBeDefined();
    expect(dto.organizationId).toBeDefined();
    expect(dto.subdomain).toBeDefined();
    expect(dto.scopes).toBeDefined();
    expect(dto.obtainedAt).toBeDefined();
    expect(dto.createdAt).toBeDefined();
    expect(dto.updatedAt).toBeDefined();
  });

  it('does not expose accessTokenRefId or refreshTokenRefId', () => {
    const dto: ZendeskInstallationDTO = {
      zendeskInstallationId: '550e8400-e29b-41d4-a716-446655440000',
      organizationId: '550e8400-e29b-41d4-a716-446655440001',
      subdomain: 'acme',
      scopes: 'read write',
      obtainedAt: '2026-05-22T12:00:00.000Z',
      lastRefreshedAt: null,
      createdAt: '2026-05-22T12:00:00.000Z',
      updatedAt: '2026-05-22T12:00:00.000Z',
    };

    // @ts-expect-error — these should not exist on read DTO
    expect(dto.accessTokenRefId).toBeUndefined();
    // @ts-expect-error — these should not exist on read DTO
    expect(dto.refreshTokenRefId).toBeUndefined();
  });

  it('allows lastRefreshedAt to be null', () => {
    const dto: ZendeskInstallationDTO = {
      zendeskInstallationId: '550e8400-e29b-41d4-a716-446655440000',
      organizationId: '550e8400-e29b-41d4-a716-446655440001',
      subdomain: 'acme',
      scopes: 'read write',
      obtainedAt: '2026-05-22T12:00:00.000Z',
      lastRefreshedAt: null,
      createdAt: '2026-05-22T12:00:00.000Z',
      updatedAt: '2026-05-22T12:00:00.000Z',
    };

    expect(dto.lastRefreshedAt).toBeNull();
  });
});
