import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CredentialTestRequestDTO, CredentialTestResponseDTO } from '../../src/connectors/credential-test.dto.js';
import { CredentialTestStatusENUM } from '../../src/shared/enums/index.js';

describe('CredentialTest DTOs', () => {
  it('CredentialTestRequestDTO accepts a fields map', () => {
    const dto = plainToInstance(CredentialTestRequestDTO, { fields: { clientId: 'abc' } });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });

  it('CredentialTestResponseDTO requires status', () => {
    const dto = plainToInstance(CredentialTestResponseDTO, { durationMs: 12 });
    const errors = validateSync(dto);
    expect(errors.length).toBeGreaterThan(0);
  });

  it('CredentialTestResponseDTO accepts VERIFIED + duration', () => {
    const dto = plainToInstance(CredentialTestResponseDTO, {
      status: CredentialTestStatusENUM.VERIFIED,
      durationMs: 12,
    });
    const errors = validateSync(dto);
    expect(errors).toHaveLength(0);
  });
});
