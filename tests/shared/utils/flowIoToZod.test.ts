import { flowIoFieldToZod, flowInterfaceInputsToZod } from '../../../src/shared/utils/flowIoToZod.js';
import { FlowIoTypeENUM } from '../../../src/shared/enums/flowIo.enum.js';

const f = (p: Record<string, unknown>) => ({ name: 'x', type: FlowIoTypeENUM.STRING, required: true, ...p }) as never;

describe('flowIoFieldToZod', () => {
  it('coerces NUMBER strings', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.NUMBER })).parse('5')).toBe(5);
  });
  it('rejects non-numeric NUMBER', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.NUMBER })).safeParse('abc').success).toBe(false);
  });
  it('coerces BOOLEAN "true"/"false" correctly', () => {
    const z = flowIoFieldToZod(f({ type: FlowIoTypeENUM.BOOLEAN }));
    expect(z.parse('true')).toBe(true);
    expect(z.parse('false')).toBe(false);
  });
  it('enforces ENUM membership', () => {
    const z = flowIoFieldToZod(f({ type: FlowIoTypeENUM.ENUM, enumValues: ['a', 'b'] }));
    expect(z.parse('a')).toBe('a');
    expect(z.safeParse('c').success).toBe(false);
  });
  it('applies default for omitted optional field', () => {
    const schema = flowInterfaceInputsToZod([f({ name: 'mode', required: false, default: 'auto' })]);
    expect(schema.parse({})).toEqual({ mode: 'auto' });
  });
  it('rejects an omitted required field', () => {
    const schema = flowInterfaceInputsToZod([f({ name: 'id', required: true })]);
    expect(schema.safeParse({}).success).toBe(false);
  });
});
