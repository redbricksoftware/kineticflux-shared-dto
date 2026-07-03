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

  // --- NUMBER tightened coercion ---
  it('NUMBER rejects empty string', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.NUMBER })).safeParse('').success).toBe(false);
  });
  it('NUMBER rejects null', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.NUMBER })).safeParse(null).success).toBe(false);
  });
  it('NUMBER rejects array', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.NUMBER })).safeParse([]).success).toBe(false);
  });
  it('NUMBER rejects boolean true', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.NUMBER })).safeParse(true).success).toBe(false);
  });

  // --- STRING tightened coercion ---
  it('STRING rejects object', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.STRING })).safeParse({ a: 1 }).success).toBe(false);
  });
  it('STRING rejects array', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.STRING })).safeParse([1]).success).toBe(false);
  });
  it('STRING rejects null', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.STRING })).safeParse(null).success).toBe(false);
  });
  it('STRING passes "hi" unchanged', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.STRING })).parse('hi')).toBe('hi');
  });
  it('STRING coerces number 5 to "5"', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.STRING })).parse(5)).toBe('5');
  });
  it('STRING coerces boolean true to "true"', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.STRING })).parse(true)).toBe('true');
  });

  // --- default applied THROUGH schema (prefault) ---
  it('NUMBER default "99" (string) is parsed to number 99 via prefault', () => {
    const result = flowInterfaceInputsToZod([f({ name: 'x', type: FlowIoTypeENUM.NUMBER, required: false, default: '99' })]).parse({});
    expect(result).toEqual({ x: 99 });
    expect(typeof result.x).toBe('number');
  });

  // --- ENUM bad default behavior with prefault ---
  // .prefault(x) sets the fallback value and then parses it through the schema.
  // An out-of-enum default ('zzz' not in ['a','b']) will fail the enum parse.
  it('ENUM bad default "zzz" (not in enumValues) fails safeParse when field is absent', () => {
    const schema = flowInterfaceInputsToZod([
      f({ name: 'e', type: FlowIoTypeENUM.ENUM, required: false, default: 'zzz', enumValues: ['a', 'b'] }),
    ]);
    // .prefault('zzz') substitutes 'zzz' on absent, then parses through z.enum(['a','b']) — FAILS
    expect(schema.safeParse({}).success).toBe(false);
  });

  // --- optional-absent passes for NUMBER and STRING ---
  it('optional NUMBER absent resolves to undefined without error', () => {
    const result = flowInterfaceInputsToZod([f({ name: 'n', type: FlowIoTypeENUM.NUMBER, required: false })]).safeParse({});
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.n).toBeUndefined();
  });
  it('optional STRING absent resolves to undefined without error', () => {
    const result = flowInterfaceInputsToZod([f({ name: 's', type: FlowIoTypeENUM.STRING, required: false })]).safeParse({});
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.s).toBeUndefined();
  });

  // --- DTO-TEST-011: OBJECT branch (z.record) ---
  it('OBJECT accepts a plain object', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.OBJECT })).parse({ a: 1 })).toEqual({ a: 1 });
  });
  it('OBJECT rejects an array', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.OBJECT })).safeParse([1, 2]).success).toBe(false);
  });
  it('OBJECT rejects a string', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.OBJECT })).safeParse('str').success).toBe(false);
  });
  it('OBJECT rejects null', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.OBJECT })).safeParse(null).success).toBe(false);
  });

  // --- DTO-TEST-011: ARRAY branch (z.array(z.unknown())) ---
  it('ARRAY accepts a mixed-type array', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.ARRAY })).parse([1, 'x', true])).toEqual([1, 'x', true]);
  });
  it('ARRAY rejects a plain object', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.ARRAY })).safeParse({ a: 1 }).success).toBe(false);
  });
  it('ARRAY rejects a string', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.ARRAY })).safeParse('str').success).toBe(false);
  });

  // --- DTO-TEST-011: ENUM with empty/missing enumValues throws ---
  it('ENUM with empty enumValues array throws, naming the field', () => {
    expect(() => flowIoFieldToZod(f({ name: 'status', type: FlowIoTypeENUM.ENUM, enumValues: [] }))).toThrow(/status/);
  });
  it('ENUM with missing enumValues throws', () => {
    expect(() => flowIoFieldToZod(f({ name: 'status', type: FlowIoTypeENUM.ENUM }))).toThrow(/status/);
  });

  // --- DTO-TEST-011: BOOLEAN '1'/'0' string coercion ---
  it('BOOLEAN coerces string "1" to true', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.BOOLEAN })).parse('1')).toBe(true);
  });
  it('BOOLEAN coerces string "0" to false', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.BOOLEAN })).parse('0')).toBe(false);
  });
  it('BOOLEAN rejects an unrecognized string like "yes"', () => {
    expect(flowIoFieldToZod(f({ type: FlowIoTypeENUM.BOOLEAN })).safeParse('yes').success).toBe(false);
  });

  // --- DTO-TEST-011: default-case fallthrough to z.unknown() ---
  it('an unrecognized field type falls through to z.unknown() and accepts anything', () => {
    const schema = flowIoFieldToZod(f({ type: 'SOMETHING_UNKNOWN' as never }));
    expect(schema.safeParse({ a: 1 }).success).toBe(true);
    expect(schema.safeParse([1, 2]).success).toBe(true);
    expect(schema.safeParse('str').success).toBe(true);
    expect(schema.safeParse(null).success).toBe(true);
  });
});
