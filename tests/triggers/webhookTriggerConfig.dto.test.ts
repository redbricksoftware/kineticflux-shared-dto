import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { WebhookTriggerConfigDTO } from '../../src/triggers/triggerCreate.dto.js';

describe('WebhookTriggerConfigDTO.eventTypes', () => {
  function validateConfig(partial: Record<string, unknown>) {
    return validateSync(plainToInstance(WebhookTriggerConfigDTO, partial));
  }

  it('accepts an array of strings', () => {
    expect(validateConfig({ vendor: 'adp', eventTypes: ['New Hire', 'Termination'] })).toHaveLength(0);
  });

  it('accepts omitting eventTypes (optional)', () => {
    expect(validateConfig({ vendor: 'generic' })).toHaveLength(0);
  });

  it('rejects a non-array eventTypes', () => {
    const errors = validateConfig({ eventTypes: 'New Hire' });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isArray');
  });

  it('rejects an array containing a non-string', () => {
    const errors = validateConfig({ eventTypes: ['New Hire', 7] });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isString');
  });
});
