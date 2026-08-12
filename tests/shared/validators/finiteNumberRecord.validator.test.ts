import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { IsFiniteNumberRecord } from '../../../src/shared/validators/finiteNumberRecord.validator.js';

class Holder {
  @IsFiniteNumberRecord({ min: 0, max: 100 })
  values!: Record<string, number>;
}

async function errorsFor(values: unknown): Promise<string[]> {
  const dto = plainToInstance(Holder, { values });
  const errors = await validate(dto);
  return errors.flatMap((e) => Object.values(e.constraints ?? {}));
}

describe('IsFiniteNumberRecord', () => {
  it('accepts an empty record and in-range values', async () => {
    expect(await errorsFor({})).toEqual([]);
    expect(await errorsFor({ a: 0, b: 100, c: 42.5 })).toEqual([]);
  });

  it('rejects a non-number value and names the offending key', async () => {
    const messages = await errorsFor({ ok: 1, bad: 'abc' });
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain('values["bad"]');
    expect(messages[0]).toContain('finite number between 0 and 100');
  });

  it('rejects Infinity — reachable over the wire because JSON.parse turns 1e999 into Infinity', async () => {
    expect(JSON.parse('{"v":1e999}').v).toBe(Infinity);
    const messages = await errorsFor(JSON.parse('{"v":1e999}'));
    expect(messages).toHaveLength(1);
    expect(messages[0]).toContain('values["v"]');
  });

  it('rejects NaN', async () => {
    const messages = await errorsFor({ v: NaN });
    expect(messages).toHaveLength(1);
  });

  it('rejects values below min and above max', async () => {
    expect(await errorsFor({ v: -1 })).toHaveLength(1);
    expect(await errorsFor({ v: 101 })).toHaveLength(1);
  });

  it('rejects arrays and scalars, which are not id→number maps', async () => {
    expect(await errorsFor([1, 2])).toHaveLength(1);
    expect(await errorsFor(7)).toHaveLength(1);
  });

  it('passes through null/undefined so @IsOptional/@IsObject own that decision', async () => {
    expect(await errorsFor(undefined)).toEqual([]);
    expect(await errorsFor(null)).toEqual([]);
  });
});
