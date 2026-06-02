import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import {
  PreviewConnectorTestDTO,
  PreviewConnectorTestResultDTO,
} from '../../src/connectors/index.js';
import { ConnectorAuthTypeENUM } from '../../src/shared/enums/connectorAuthType.enum.js';

describe('PreviewConnectorTestDTO', () => {
  it('accepts a minimal payload with just connectorId', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, {
      connectorId: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('accepts credsJson + metadata', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, {
      connectorId: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
      credsJson: { accessKeyId: 'AKIA...', secretAccessKey: 'secret' },
      metadata: { region: 'us-east-1', bucket: 'my-bucket' },
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('rejects when connectorId is missing', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, {});
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
    expect(errors.some((e) => e.property === 'connectorId')).toBe(true);
  });

  it('rejects when connectorId is not a UUID', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, { connectorId: 'not-a-uuid' });
    const errors = validateSync(dto);
    expect(errors.some((e) => e.property === 'connectorId')).toBe(true);
  });

  it('rejects when credsJson is not an object', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, {
      connectorId: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
      credsJson: 'string-not-object',
    });
    const errors = validateSync(dto);
    expect(errors.some((e) => e.property === 'credsJson')).toBe(true);
  });

  // M20: optional authType field
  it('M20: accepts a valid authType (optional field present)', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, {
      connectorId: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
      authType: ConnectorAuthTypeENUM.BEARER,
    });
    expect(validateSync(dto)).toHaveLength(0);
  });

  it('M20: accepts when authType is absent (field is optional)', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, {
      connectorId: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
    });
    const errors = validateSync(dto);
    expect(errors.every((e) => e.property !== 'authType')).toBe(true);
  });

  it('M20: rejects an invalid authType value', () => {
    const dto = plainToInstance(PreviewConnectorTestDTO, {
      connectorId: 'b6c7e3f0-1d4f-4a3b-9b1d-0a8e9f2c1234',
      authType: 'NOT_A_VALID_AUTH_TYPE',
    });
    const errors = validateSync(dto);
    expect(errors.some((e) => e.property === 'authType')).toBe(true);
  });
});

describe('PreviewConnectorTestResultDTO', () => {
  it('is shape-compatible with a success response', () => {
    const result: PreviewConnectorTestResultDTO = { ok: true };
    expect(result.ok).toBe(true);
  });

  it('is shape-compatible with a failure response carrying message', () => {
    const result: PreviewConnectorTestResultDTO = {
      ok: false,
      message: 'HeadBucket failed: AccessDenied',
    };
    expect(result.ok).toBe(false);
    expect(result.message).toBe('HeadBucket failed: AccessDenied');
  });
});
