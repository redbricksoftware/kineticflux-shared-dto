import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateFlowDTO, UpdateFlowDTO } from '../../src/runs/flow.entity.js';

async function violations<T extends object>(cls: new () => T, payload: unknown) {
  const dto = plainToInstance(cls, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

describe('CreateFlowDTO.flowFailureContact', () => {
  it('accepts undefined', async () => {
    expect(await violations(CreateFlowDTO, { name: 'My Flow' })).toEqual([]);
  });

  it('accepts a valid email', async () => {
    expect(
      await violations(CreateFlowDTO, { name: 'My Flow', flowFailureContact: 'owner@acme.com' }),
    ).toEqual([]);
  });

  it('rejects an invalid email', async () => {
    const v = await violations(CreateFlowDTO, {
      name: 'My Flow',
      flowFailureContact: 'not-an-email',
    });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('flowFailureContact');
  });

  it('rejects a 256-character input', async () => {
    const long = 'a'.repeat(250) + '@b.co';
    const v = await violations(CreateFlowDTO, { name: 'My Flow', flowFailureContact: long });
    expect(v.length).toBeGreaterThan(0);
  });

});

describe('UpdateFlowDTO.flowFailureContact', () => {
  it('accepts undefined (leave unchanged)', async () => {
    expect(await violations(UpdateFlowDTO, {})).toEqual([]);
  });

  it('accepts null (explicit clear)', async () => {
    expect(await violations(UpdateFlowDTO, { flowFailureContact: null })).toEqual([]);
  });

  it('accepts a valid email', async () => {
    expect(
      await violations(UpdateFlowDTO, { flowFailureContact: 'owner@acme.com' }),
    ).toEqual([]);
  });

  it('rejects an invalid email', async () => {
    const v = await violations(UpdateFlowDTO, { flowFailureContact: 'bad' });
    expect(v.length).toBeGreaterThan(0);
  });

});

describe.each([
  ['CreateFlowDTO', CreateFlowDTO],
  ['UpdateFlowDTO', UpdateFlowDTO],
])('%s: the webhook that is told of the end of a run (svc-122-05)', (_name, cls: new () => object) => {
  const properties = async (patch: object) => (await violations(cls, { name: 'My Flow', ...patch })).map((v) => v.property);

  it('takes an address and a secret, and null to remove them', async () => {
    const webhook = { webhookUrl: 'https://hooks.example.com/runs?team=1', webhookSecretRefId: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10' };
    expect(await properties(webhook)).toEqual([]);
    expect(plainToInstance(cls, webhook)).toMatchObject(webhook);
    expect(await properties({ webhookUrl: null, webhookSecretRefId: null })).toEqual([]);
  });

  it.each(['http://hooks.example.com/', 'https://127.0.0.1/', 'https://169.254.169.254/latest', 'https://user:pw@example.com/', 'hooks', '', `https://example.com/${'a'.repeat(2048)}`])('refuses the address %s', async (webhookUrl) => {
    expect(await properties({ webhookUrl })).toEqual(['webhookUrl']);
  });

  it('refuses what is no id of a secret', async () => {
    expect(await properties({ webhookSecretRefId: 'hunter2' })).toEqual(['webhookSecretRefId']);
  });
});
