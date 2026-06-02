import { plainToInstance } from 'class-transformer';
import { validateSync } from 'class-validator';
import {
  CreateConnectorInstanceDTO,
  UpdateConnectorInstanceDTO,
  ConnectorInstanceRowDTO,
} from '../../src/connectors/connectorInstance.dto.js';
import { ConnectorEnvironmentENUM } from '../../src/shared/enums/connectorEnvironment.enum.js';
import { CredentialTestStatusENUM } from '../../src/shared/enums/credentialTestStatus.enum.js';

describe('CreateConnectorInstanceDTO', () => {
  it('validates with environment field required', () => {
    const valid = plainToInstance(CreateConnectorInstanceDTO, {
      connectorId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
      name: 'Test Instance',
      environment: ConnectorEnvironmentENUM.PRODUCTION,
    });
    const errors = validateSync(valid);
    expect(errors).toHaveLength(0);
  });

  it('fails validation when environment is missing', () => {
    const invalid = plainToInstance(CreateConnectorInstanceDTO, {
      connectorId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
      name: 'Test Instance',
    });
    const errors = validateSync(invalid);
    expect(errors.length).toBeGreaterThan(0);
  });

  // M21: lastTestStatus and lastTestedAt are server-managed; removed from create DTO.
  it('M21: does not declare lastTestStatus or lastTestedAt — server-managed fields are absent from the create DTO', () => {
    // With excludeExtraneousValues:true, class-transformer strips any property
    // that lacks @Expose() or is not declared on the class. Confirming both
    // server-managed fields are stripped proves they are no longer declared.
    const dto = plainToInstance(
      CreateConnectorInstanceDTO,
      {
        connectorId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
        name: 'Test Instance',
        environment: ConnectorEnvironmentENUM.SANDBOX,
        lastTestStatus: CredentialTestStatusENUM.VERIFIED,
        lastTestedAt: '2026-05-17T20:00:00.000Z',
      },
      { excludeExtraneousValues: true },
    );
    // Server-managed fields must not be present on the stripped DTO.
    expect(Object.prototype.hasOwnProperty.call(dto, 'lastTestStatus')).toBe(false);
    expect(Object.prototype.hasOwnProperty.call(dto, 'lastTestedAt')).toBe(false);
  });
});

describe('UpdateConnectorInstanceDTO — M19: credsJson/credsJsonPatch mutual exclusion', () => {
  it('FAILS when both credsJson and credsJsonPatch are present', () => {
    const dto = plainToInstance(UpdateConnectorInstanceDTO, {
      credsJson: { token: 'abc' },
      credsJsonPatch: { token: 'xyz' },
    });
    const errors = validateSync(dto);
    expect(errors.some((e) => e.property === 'credsJson')).toBe(true);
    const credsJsonError = errors.find((e) => e.property === 'credsJson');
    expect(Object.keys(credsJsonError?.constraints ?? {})).toContain('credsJsonMutuallyExclusive');
  });

  it('passes when only credsJson is present', () => {
    const dto = plainToInstance(UpdateConnectorInstanceDTO, {
      credsJson: { token: 'abc' },
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('passes when only credsJsonPatch is present', () => {
    const dto = plainToInstance(UpdateConnectorInstanceDTO, {
      credsJsonPatch: { token: 'xyz' },
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('passes when neither credsJson nor credsJsonPatch is present', () => {
    const dto = plainToInstance(UpdateConnectorInstanceDTO, {
      environment: ConnectorEnvironmentENUM.SANDBOX,
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });
});

describe('UpdateConnectorInstanceDTO', () => {
  it('validates with only environment field', () => {
    const valid = plainToInstance(UpdateConnectorInstanceDTO, {
      environment: ConnectorEnvironmentENUM.SANDBOX,
    });
    const errors = validateSync(valid);
    expect(errors).toHaveLength(0);
  });
});

describe('ConnectorInstanceRowDTO', () => {
  it('carries environment, lastTestStatus, and lastTestedAt fields', () => {
    const row = plainToInstance(ConnectorInstanceRowDTO, {
      connectorInstanceId: '6f1e2d3c-4b5a-4c6d-8e7f-0a1b2c3d4e5f',
      organizationId: '11111111-2222-3333-4444-555555555555',
      connectorId: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
      connectorVendor: 'slack',
      connectorDisplayName: 'Slack',
      connectorIcon: null,
      connectorStatus: 'GA',
      connectorAllowedAuthTypes: ['BOT_TOKEN'],
      name: 'Production Slack',
      secretRefId: null,
      authType: null,
      enabled: true,
      lastUsedAt: null,
      createdAt: '2026-05-01T09:12:00.000Z',
      updatedAt: '2026-05-07T15:42:00.000Z',
      createdBy: null,
      environment: ConnectorEnvironmentENUM.PRODUCTION,
      lastTestStatus: CredentialTestStatusENUM.VERIFIED,
      lastTestedAt: '2026-05-17T20:00:00.000Z',
    });
    expect(row.environment).toBe(ConnectorEnvironmentENUM.PRODUCTION);
    expect(row.lastTestStatus).toBe(CredentialTestStatusENUM.VERIFIED);
    expect(row.lastTestedAt).toBe('2026-05-17T20:00:00.000Z');
  });
});
