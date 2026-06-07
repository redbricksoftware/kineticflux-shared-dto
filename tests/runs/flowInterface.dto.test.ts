import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { FlowIoFieldDTO, FlowInterfaceDTO } from '../../src/runs/flowInterface.dto.js';
import { FlowIoTypeENUM } from '../../src/shared/enums/flowIo.enum.js';

function field(p: Partial<FlowIoFieldDTO>): FlowIoFieldDTO {
  return plainToInstance(FlowIoFieldDTO, { name: 'x', type: FlowIoTypeENUM.STRING, required: true, ...p });
}

describe('FlowIoFieldDTO', () => {
  it('accepts a valid letter-first name', () => {
    expect(validateSync(field({ name: 'userName' }))).toHaveLength(0);
  });
  it('rejects a leading-underscore name (reserved)', () => {
    expect(validateSync(field({ name: '__inputs' })).length).toBeGreaterThan(0);
  });
  it('rejects a name starting with a digit', () => {
    expect(validateSync(field({ name: '1abc' })).length).toBeGreaterThan(0);
  });
  it('accepts ENUM with enumValues', () => {
    expect(validateSync(field({ type: FlowIoTypeENUM.ENUM, enumValues: ['a', 'b'] }))).toHaveLength(0);
  });
});

describe('FlowInterfaceDTO', () => {
  it('validates nested fields', () => {
    const dto = plainToInstance(FlowInterfaceDTO, {
      inputs: [{ name: 'a', type: 'STRING', required: true }],
      outputs: [],
      hash: 'deadbeef',
      callable: true,
    });
    expect(validateSync(dto)).toHaveLength(0);
  });
});
