import { FlowIoTypeENUM } from '../../../src/shared/enums/flowIo.enum.js';

describe('FlowIoTypeENUM', () => {
  it('has the six field types', () => {
    expect(Object.values(FlowIoTypeENUM).sort()).toEqual(
      ['ARRAY', 'BOOLEAN', 'ENUM', 'NUMBER', 'OBJECT', 'STRING'],
    );
  });
});
