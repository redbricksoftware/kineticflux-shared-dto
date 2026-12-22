import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { PostRunTerminalDTO } from '../../src/runs/postRunTerminal.dto.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(PostRunTerminalDTO, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

const valid = {
  organizationId: '326a873f-9569-4d04-8b44-31f82feb561f',
  flowId: '8afd035f-544b-4646-857a-c18dbd2638a3',
  flowName: 'My Flow',
  status: 'FAILED',
  errorType: 'COMPONENT_ERROR',
  errorMessage: 'boom',
  finishedAt: '2026-05-10T12:34:56.000Z',
};

describe('PostRunTerminalDTO', () => {
  it('accepts a fully-populated valid payload', async () => {
    expect(await violations(valid)).toEqual([]);
  });

  it('accepts a minimal payload (omitting optional fields)', async () => {
    const minimal = {
      organizationId: valid.organizationId,
      flowId: valid.flowId,
      status: valid.status,
      finishedAt: valid.finishedAt,
    };
    expect(await violations(minimal)).toEqual([]);
  });

  it('accepts null for flowName / errorType / errorMessage', async () => {
    expect(
      await violations({ ...valid, flowName: null, errorType: null, errorMessage: null }),
    ).toEqual([]);
  });

  it('rejects a non-UUID organizationId', async () => {
    const v = await violations({ ...valid, organizationId: 'not-a-uuid' });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('organizationId');
  });

  it('rejects a non-UUID flowId', async () => {
    const v = await violations({ ...valid, flowId: 'nope' });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('flowId');
  });

  it('rejects an unknown status', async () => {
    const v = await violations({ ...valid, status: 'WAT' });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('status');
  });

  it('accepts each of the four allowed statuses', async () => {
    for (const status of ['FAILED', 'SUCCEEDED', 'TIMED_OUT', 'CANCELLED']) {
      expect(await violations({ ...valid, status })).toEqual([]);
    }
  });

  it('rejects a non-ISO finishedAt', async () => {
    const v = await violations({ ...valid, finishedAt: 'yesterday' });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('finishedAt');
  });

  it('rejects an errorMessage longer than 2000 chars', async () => {
    const v = await violations({ ...valid, errorMessage: 'x'.repeat(2001) });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('errorMessage');
  });

  it('rejects when finishedAt is omitted', async () => {
    const withoutFinishedAt = {
      organizationId: valid.organizationId,
      flowId: valid.flowId,
      flowName: valid.flowName,
      status: valid.status,
      errorType: valid.errorType,
      errorMessage: valid.errorMessage,
    };
    const v = await violations(withoutFinishedAt);
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('finishedAt');
  });

  it.each([true, false])('takes runFinishedSent: %s, and nothing but a boolean', async (runFinishedSent) => {
    const dto = plainToInstance(PostRunTerminalDTO, { ...valid, runFinishedSent });
    expect(await validate(dto, { whitelist: true, forbidNonWhitelisted: true })).toEqual([]);
    expect(dto.runFinishedSent).toBe(runFinishedSent);
    expect((await violations({ ...valid, runFinishedSent: String(runFinishedSent) })).map((v) => v.property)).toEqual(['runFinishedSent']);
  });
});
