import {
  flowIoFieldToZod,
  flowInterfaceInputsToZod,
  normalizeFlowIoType,
  safeFlowIoTypeString,
  FLOW_IO_TYPE_ALIASES,
} from '../../../src/shared/utils/flowIoToZod.js';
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
});

describe('normalizeFlowIoType', () => {
  it('accepts canonical enum values', () => {
    expect(normalizeFlowIoType('STRING')).toBe(FlowIoTypeENUM.STRING);
    expect(normalizeFlowIoType(FlowIoTypeENUM.OBJECT)).toBe(FlowIoTypeENUM.OBJECT);
  });
  it('normalizes case-insensitively with trim', () => {
    expect(normalizeFlowIoType('string')).toBe(FlowIoTypeENUM.STRING);
    expect(normalizeFlowIoType(' Number ')).toBe(FlowIoTypeENUM.NUMBER);
    expect(normalizeFlowIoType('Boolean')).toBe(FlowIoTypeENUM.BOOLEAN);
  });
  it('maps aliases', () => {
    expect(normalizeFlowIoType('json')).toBe(FlowIoTypeENUM.OBJECT);
    expect(normalizeFlowIoType('text')).toBe(FlowIoTypeENUM.STRING);
    expect(normalizeFlowIoType('int')).toBe(FlowIoTypeENUM.NUMBER);
    expect(normalizeFlowIoType('integer')).toBe(FlowIoTypeENUM.NUMBER);
    expect(normalizeFlowIoType('float')).toBe(FlowIoTypeENUM.NUMBER);
    expect(normalizeFlowIoType('bool')).toBe(FlowIoTypeENUM.BOOLEAN);
    expect(normalizeFlowIoType('list')).toBe(FlowIoTypeENUM.ARRAY);
    expect(normalizeFlowIoType('enum')).toBe(FlowIoTypeENUM.ENUM);
  });
  it('throws on unknown types and non-strings', () => {
    expect(() => normalizeFlowIoType('banana')).toThrow(/Unknown flow I\/O type 'banana'/);
    expect(() => normalizeFlowIoType(undefined)).toThrow(/Unknown flow I\/O type/);
    expect(() => normalizeFlowIoType(42)).toThrow(/Unknown flow I\/O type/);
    expect(() => normalizeFlowIoType('banana', 'associateOid')).toThrow(/associateOid/);
  });
  it('throws on prototype-chain keys — no proto pollution', () => {
    // A plain-object lookup would resolve '__proto__' to Object.prototype and
    // 'constructor' to the Object constructor (both truthy non-enum values),
    // silently bypassing the loud-fail contract. The null-proto table rejects them.
    expect(() => normalizeFlowIoType('__proto__')).toThrow(/Unknown flow I\/O type/);
    expect(() => normalizeFlowIoType('constructor')).toThrow(/Unknown flow I\/O type/);
    expect(() => normalizeFlowIoType('toString')).toThrow(/Unknown flow I\/O type/);
  });

  // --- FLOWIO-TYPES 422->500 regression: String(x) throws TypeError when x is an
  // object whose toString/valueOf are both non-callable. normalizeFlowIoType's
  // throw-message template must never let that TypeError escape in place of the
  // documented loud-fail Error.
  it('throws a normal Error (not TypeError) for an object with non-callable toString/valueOf', () => {
    let caught: unknown;
    try {
      normalizeFlowIoType({ toString: 1, valueOf: 2 });
    } catch (e) {
      caught = e;
    }
    expect(caught).toBeInstanceOf(Error);
    expect(caught).not.toBeInstanceOf(TypeError);
    expect((caught as Error).message).toMatch(/Unknown flow I\/O type '\[object Object\]'/);
  });

  it('throws a normal Error for an object whose toString is a non-callable object', () => {
    let caught: unknown;
    try {
      normalizeFlowIoType({ toString: {} });
    } catch (e) {
      caught = e;
    }
    expect(caught).toBeInstanceOf(Error);
    expect(caught).not.toBeInstanceOf(TypeError);
    expect((caught as Error).message).toMatch(/Unknown flow I\/O type '\[object Object\]'/);
  });

  it('throws a normal Error for a null-prototype object (no inherited toString/valueOf at all)', () => {
    let caught: unknown;
    try {
      normalizeFlowIoType(Object.create(null));
    } catch (e) {
      caught = e;
    }
    expect(caught).toBeInstanceOf(Error);
    expect(caught).not.toBeInstanceOf(TypeError);
    expect((caught as Error).message).toMatch(/Unknown flow I\/O type '\[object Object\]'/);
  });

  it('throws a normal Error for a Symbol', () => {
    let caught: unknown;
    try {
      normalizeFlowIoType(Symbol('x'));
    } catch (e) {
      caught = e;
    }
    expect(caught).toBeInstanceOf(Error);
    expect(caught).not.toBeInstanceOf(TypeError);
    expect((caught as Error).message).toMatch(/Unknown flow I\/O type/);
  });
});

describe('FlowIoTypeENUM <-> alias-table parity (FLOWIO-TYPES-FU a)', () => {
  it('every FlowIoTypeENUM canonical value normalizes to itself', () => {
    for (const canonical of Object.values(FlowIoTypeENUM)) {
      expect(normalizeFlowIoType(canonical)).toBe(canonical);
    }
  });

  it('every alias in FLOW_IO_TYPE_ALIASES maps to a real FlowIoTypeENUM member', () => {
    const members = new Set<string>(Object.values(FlowIoTypeENUM));
    for (const [alias, mapped] of Object.entries(FLOW_IO_TYPE_ALIASES)) {
      expect(members.has(mapped)).toBe(true);
      // and normalizeFlowIoType actually resolves the alias to that same value
      expect(normalizeFlowIoType(alias)).toBe(mapped);
    }
  });

  it('unknown types still fail loudly (not silently absorbed as an alias)', () => {
    expect(() => normalizeFlowIoType('not-a-real-type')).toThrow(/Unknown flow I\/O type/);
  });
});

describe('safeFlowIoTypeString', () => {
  it('returns a string type unchanged (caller handles truncation)', () => {
    expect(safeFlowIoTypeString('banana')).toBe('banana');
    expect(safeFlowIoTypeString('')).toBe('');
  });

  it('never throws for an object with non-callable toString/valueOf', () => {
    expect(() => safeFlowIoTypeString({ toString: 1, valueOf: 2 })).not.toThrow();
    expect(safeFlowIoTypeString({ toString: 1, valueOf: 2 })).toBe('[object Object]');
  });

  it('never throws for an object whose toString is a non-callable object', () => {
    expect(safeFlowIoTypeString({ toString: {} })).toBe('[object Object]');
  });

  it('never throws for a null-prototype object', () => {
    expect(safeFlowIoTypeString(Object.create(null))).toBe('[object Object]');
  });

  it('is uniform for a Symbol even though String(Symbol()) itself would not throw', () => {
    expect(safeFlowIoTypeString(Symbol('x'))).toBe('[object Symbol]');
  });

  it('is uniform for other non-string primitives via Object.prototype.toString', () => {
    expect(safeFlowIoTypeString(42)).toBe('[object Number]');
    expect(safeFlowIoTypeString(true)).toBe('[object Boolean]');
    expect(safeFlowIoTypeString(undefined)).toBe('[object Undefined]');
    expect(safeFlowIoTypeString(null)).toBe('[object Null]');
  });

  it('never throws for an array', () => {
    expect(safeFlowIoTypeString([1, 2])).toBe('[object Array]');
  });
});

describe('flowIoFieldToZod — normalization + loud fail (FLOWIO-TYPES)', () => {
  it('lowercase "string" behaves as STRING: rejects objects (the run-019f7c9b bug)', () => {
    const schema = flowIoFieldToZod(f({ type: 'string' as never }));
    expect(schema.safeParse({ associateOid: 'G3ABCDE12' }).success).toBe(false);
    expect(schema.parse('G3ABCDE12')).toBe('G3ABCDE12');
  });
  it('lowercase "json" behaves as OBJECT', () => {
    const schema = flowIoFieldToZod(f({ type: 'json' as never }));
    expect(schema.parse({ a: 1 })).toEqual({ a: 1 });
    expect(schema.safeParse('not-an-object').success).toBe(false);
  });
  it('throws on unknown type instead of degrading to z.unknown()', () => {
    expect(() => flowIoFieldToZod(f({ type: 'banana' as never }))).toThrow(/Unknown flow I\/O type/);
  });
  it('throws on prototype-chain type keys instead of returning a prototype member', () => {
    expect(() => flowIoFieldToZod(f({ type: '__proto__' as never }))).toThrow(/Unknown flow I\/O type/);
    expect(() => flowIoFieldToZod(f({ type: 'constructor' as never }))).toThrow(/Unknown flow I\/O type/);
  });
  it('flowInterfaceInputsToZod propagates the throw', () => {
    expect(() => flowInterfaceInputsToZod([f({ type: 'banana' as never })])).toThrow(/Unknown flow I\/O type/);
  });
});
