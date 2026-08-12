import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { SessionKeyStrategyENUM } from '../../src/shared/enums/conversation.enum.js';
import { WebhookTriggerConfigDTO } from '../../src/triggers/triggerCreate.dto.js';

function validateConfig(partial: Record<string, unknown>) {
  return validateSync(plainToInstance(WebhookTriggerConfigDTO, partial));
}

describe('WebhookTriggerConfigDTO.eventTypes', () => {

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

// The DTO is what the global whitelist+forbidNonWhitelisted ValidationPipe
// consults, so a key absent from this class is not merely unvalidated — it is
// stripped, and (with forbidNonWhitelisted) 400s the request. Before this field
// existed, that made a chat trigger unconfigurable over the trigger CRUD API.
describe('WebhookTriggerConfigDTO.sessionKeyStrategy', () => {
  it.each(Object.values(SessionKeyStrategyENUM))('accepts the evaluable strategy %s', (strategy) => {
    expect(validateConfig({ vendor: 'slack', sessionKeyStrategy: strategy })).toHaveLength(0);
  });

  it('accepts omitting sessionKeyStrategy (optional; absent means THREAD)', () => {
    expect(validateConfig({ vendor: 'slack' })).toHaveLength(0);
  });

  it('rejects CUSTOM — the removed member no ingress can evaluate', () => {
    const errors = validateConfig({ sessionKeyStrategy: 'CUSTOM' });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isEnum');
  });

  it('rejects an unrecognised strategy', () => {
    const errors = validateConfig({ sessionKeyStrategy: 'PER_MOON_PHASE' });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isEnum');
  });

  it('rejects a lowercase strategy — the persisted vocabulary is uppercase and case-sensitive', () => {
    const errors = validateConfig({ sessionKeyStrategy: 'thread' });
    expect(errors.length).toBeGreaterThan(0);
    expect(errors[0].constraints).toHaveProperty('isEnum');
  });
});
