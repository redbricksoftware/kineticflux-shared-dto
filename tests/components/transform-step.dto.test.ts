import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { TransformStepBuiltinDTO } from '../../src/components/data-mapper/transform-step.dto.js';
import { BuiltinOpENUM } from '../../src/components/data-mapper/builtin-op.enum.js';

describe('TransformStepBuiltinDTO.op @IsEnum(BuiltinOpENUM)', () => {
  function validateStep(partial: Record<string, unknown>) {
    return validateSync(plainToInstance(TransformStepBuiltinDTO, partial));
  }

  it('accepts every BuiltinOpENUM value', () => {
    for (const op of Object.values(BuiltinOpENUM)) {
      const errors = validateStep({ kind: 'builtin', op });
      expect(errors).toHaveLength(0);
    }
  });

  it('rejects an op string not in the enum', () => {
    const errors = validateStep({ kind: 'builtin', op: 'NOT_A_REAL_OP' });
    expect(errors.length).toBeGreaterThan(0);
    const opError = errors.find((e) => e.property === 'op');
    expect(opError?.constraints).toHaveProperty('isEnum');
  });

  it('rejects a numeric op', () => {
    const errors = validateStep({ kind: 'builtin', op: 5 });
    const opError = errors.find((e) => e.property === 'op');
    expect(opError?.constraints).toHaveProperty('isEnum');
  });
});
