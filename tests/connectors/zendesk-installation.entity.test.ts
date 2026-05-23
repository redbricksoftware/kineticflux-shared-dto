import 'reflect-metadata';
import { getMetadataArgsStorage } from 'typeorm';
import { ZendeskInstallation } from '../../src/connectors/zendesk-installation.entity';

describe('ZendeskInstallation entity', () => {
  it('is properly decorated as a TypeORM entity', () => {
    const metadata = getMetadataArgsStorage().tables.find(
      t => t.target === ZendeskInstallation
    );
    expect(metadata).toBeDefined();
    expect(metadata?.name).toBe('zendesk_installations');
  });

  it('declares all required columns', () => {
    const cols = getMetadataArgsStorage()
      .columns.filter(c => c.target === ZendeskInstallation)
      .map(c => c.propertyName);

    const expected = [
      'zendeskInstallationId',
      'organizationId',
      'subdomain',
      'accessTokenRefId',
      'refreshTokenRefId',
      'scopes',
      'obtainedAt',
      'lastRefreshedAt',
    ];

    for (const field of expected) {
      expect(cols).toContain(field);
    }
  });

  it('has @Index on organizationId', () => {
    const indices = getMetadataArgsStorage()
      .indices.filter(i => i.target === ZendeskInstallation);
    expect(indices.length).toBeGreaterThan(0);
    const hasOrgIdIndex = indices.some(i => {
      if (!i.columns) return false;
      const colsStr = Array.isArray(i.columns)
        ? i.columns.join(',')
        : String(i.columns);
      return colsStr.includes('organizationId');
    });
    expect(hasOrgIdIndex).toBe(true);
  });
});
