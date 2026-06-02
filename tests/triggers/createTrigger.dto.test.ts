import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateTriggerDTO } from '../../src/triggers/triggerCreate.dto.js';
import { TriggerKindENUM } from '../../src/shared/enums/trigger.enum.js';

function validate(payload: Record<string, unknown>) {
  return validateSync(plainToInstance(CreateTriggerDTO, payload));
}

describe('CreateTriggerDTO — config conditional requirement (N14)', () => {
  it('WEBHOOK kind without config FAILS validation', () => {
    const errors = validate({ vertexId: 'v1', kind: TriggerKindENUM.WEBHOOK });
    expect(errors.length).toBeGreaterThan(0);
    const configError = errors.find((e) => e.property === 'config');
    expect(configError).toBeDefined();
  });

  it('WEBHOOK kind with config passes validation', () => {
    const errors = validate({
      vertexId: 'v1',
      kind: TriggerKindENUM.WEBHOOK,
      config: {},
    });
    expect(errors).toHaveLength(0);
  });

  it('SCHEDULE kind without config passes validation', () => {
    const errors = validate({ vertexId: 'v1', kind: TriggerKindENUM.SCHEDULE });
    expect(errors).toHaveLength(0);
  });

  it('MANUAL kind without config passes validation', () => {
    const errors = validate({ vertexId: 'v1', kind: TriggerKindENUM.MANUAL });
    expect(errors).toHaveLength(0);
  });
});
