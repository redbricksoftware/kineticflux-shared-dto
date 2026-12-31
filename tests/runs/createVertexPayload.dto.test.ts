import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateVertexPayloadDTO, LOOP_ITERATION_PATH_MAX_LENGTH } from '../../src/runs/dto/createVertexPayload.dto.js';
import { AUDIT_MAX_BYTES } from '../../src/runs/auditPayloadLimit.js';
import { loopIterationsOf } from '../../src/runs/loopIterationPath.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(CreateVertexPayloadDTO, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

const valid = {
  vertexId: 'slack-post-1',
  iterationIndex: 0,
  inputPayload: { foo: 'bar' },
  outputPayload: { baz: 'qux' },
};

describe('CreateVertexPayloadDTO', () => {
  it('accepts a fully-populated valid payload', async () => {
    expect(await violations(valid)).toEqual([]);
  });

  it.each(['inputPayload', 'outputPayload'])('takes as much in %s as the runner sends, and no more', async (part) => {
    const ofSize = (bytes: number) => ({ text: 'x'.repeat(bytes - '{"text":""}'.length) });
    expect(await violations({ ...valid, [part]: ofSize(AUDIT_MAX_BYTES) })).toEqual([]);
    expect(await violations({ ...valid, [part]: ofSize(AUDIT_MAX_BYTES + 1) })).toMatchObject([{ property: part }]);
  });

  it('accepts a minimal payload (omitting optional fields)', async () => {
    const minimal = { vertexId: valid.vertexId, iterationIndex: valid.iterationIndex };
    expect(await violations(minimal)).toEqual([]);
  });

  it('accepts iterationIndex 0 (non-loop vertex under the old convention)', async () => {
    expect(await violations({ ...valid, iterationIndex: 0 })).toEqual([]);
  });

  it('accepts iterationIndex null (non-loop vertex)', async () => {
    expect(await violations({ ...valid, iterationIndex: null })).toEqual([]);
  });

  it('accepts a positive integer iterationIndex (loop iteration)', async () => {
    expect(await violations({ ...valid, iterationIndex: 3 })).toEqual([]);
  });

  it('rejects a missing iterationIndex', async () => {
    const { iterationIndex: _iterationIndex, ...withoutIterationIndex } = valid;
    const v = await violations(withoutIterationIndex);
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('iterationIndex');
  });

  it('rejects an undefined iterationIndex', async () => {
    const v = await violations({ ...valid, iterationIndex: undefined });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('iterationIndex');
  });

  it('rejects a negative iterationIndex', async () => {
    const v = await violations({ ...valid, iterationIndex: -1 });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('iterationIndex');
  });

  it('rejects a non-integer iterationIndex', async () => {
    const v = await violations({ ...valid, iterationIndex: 1.5 });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('iterationIndex');
  });

  it('rejects a missing vertexId', async () => {
    const { vertexId: _vertexId, ...withoutVertexId } = valid;
    const v = await violations(withoutVertexId);
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('vertexId');
  });

  // loopIterationPath — the nested-loop upsert-key discriminator. Optional so
  // runners predating the field keep validating; iterationIndex is untouched.
  describe('loopIterationPath', () => {
    it('accepts the payload when omitted entirely (non-loop vertex / legacy runner)', async () => {
      expect(await violations(valid)).toEqual([]);
    });

    it('accepts null', async () => {
      expect(await violations({ ...valid, loopIterationPath: null })).toEqual([]);
    });

    it.each(['0', '3', '2.0.7', '10.4', '0.0.0.0.12', 'L0123456789ab.0', 'Lffffffffffff.2.0.7'])('accepts %p', async (path) => {
      expect(await violations({ ...valid, loopIterationPath: path })).toEqual([]);
    });

    it.each(['', '.', '1.', '.1', '1..2', '1.2.', 'a', '1.a', '-1', '1.-2', '1 .2', ' 1.2', '1.2 ', 'L0123456789ab', 'L0123456789ab.', 'L0123456789a.0', 'L0123456789AB.0', '0.L0123456789ab', 'L0123456789ab0'])(
      'rejects %p',
      async (path) => {
        const v = await violations({ ...valid, loopIterationPath: path });
        expect(v.length).toBeGreaterThan(0);
        expect(v[0]?.property).toBe('loopIterationPath');
      },
    );

    it('gives the indices without the tag of the loop', () => {
      expect(loopIterationsOf('L0123456789ab.2.0')).toBe('2.0');
      expect(loopIterationsOf('2.0')).toBe('2.0');
    });

    it('rejects a non-string', async () => {
      const v = await violations({ ...valid, loopIterationPath: 12 });
      expect(v.length).toBeGreaterThan(0);
      expect(v[0]?.property).toBe('loopIterationPath');
    });

    // svc applies the SAME cap to run-events off the Redis stream, which never
    // reach these decorators. It imports the constant rather than re-typing 256.
    it('exports the max length as a constant, and the validator uses it', async () => {
      expect(LOOP_ITERATION_PATH_MAX_LENGTH).toBe(256);

      const atLimit = '1'.repeat(LOOP_ITERATION_PATH_MAX_LENGTH);
      expect(await violations({ ...valid, loopIterationPath: atLimit })).toEqual([]);

      const overLimit = '1'.repeat(LOOP_ITERATION_PATH_MAX_LENGTH + 1);
      const v = await violations({ ...valid, loopIterationPath: overLimit });
      expect(v.length).toBeGreaterThan(0);
      expect(v[0]?.property).toBe('loopIterationPath');
    });

    it('rejects a path longer than 256 chars', async () => {
      const tooLong = Array.from({ length: 129 }, () => '1').join('.'); // 257 chars
      expect(tooLong.length).toBe(257);
      const v = await violations({ ...valid, loopIterationPath: tooLong });
      expect(v.length).toBeGreaterThan(0);
      expect(v[0]?.property).toBe('loopIterationPath');
    });

    it('does not disturb iterationIndex validation', async () => {
      expect(await violations({ ...valid, iterationIndex: null, loopIterationPath: null })).toEqual([]);
      const v = await violations({ ...valid, iterationIndex: -1, loopIterationPath: '2.0.7' });
      expect(v.map((e) => e.property)).toEqual(['iterationIndex']);
    });
  });
});
