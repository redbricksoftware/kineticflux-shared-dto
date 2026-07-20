import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateVertexPayloadDTO } from '../../src/runs/dto/createVertexPayload.dto.js';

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
});
