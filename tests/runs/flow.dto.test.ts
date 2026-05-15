import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateFlowDTO, UpdateFlowDTO } from '../../src/runs/flow.entity';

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

  it('accepts data.authProfiles metadata when provided', async () => {
    expect(
      await violations(CreateFlowDTO, {
        name: 'My Flow',
        data: {
          nodes: [],
          edges: [],
          viewport: { x: 0, y: 0, zoom: 1 },
          authProfiles: [
            {
              profileId: '8f61d4f4-b8c5-4a89-ad8f-c00587f39029',
              connectorVendor: 'slack',
              name: 'Slack Auth',
              fields: { botToken: '9c76f63b-0a1a-4f7a-9749-2d94490e6dae' },
              vertexIds: ['vertex-1'],
            },
          ],
        },
      }),
    ).toEqual([]);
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

  it('accepts data.authProfiles metadata when provided', async () => {
    expect(
      await violations(UpdateFlowDTO, {
        data: {
          nodes: [],
          edges: [],
          viewport: { x: 0, y: 0, zoom: 1 },
          authProfiles: [
            {
              profileId: '8f61d4f4-b8c5-4a89-ad8f-c00587f39029',
              connectorVendor: 'gmail',
              name: 'Gmail Auth',
              fields: { oauthAccessToken: '9c76f63b-0a1a-4f7a-9749-2d94490e6dae' },
              vertexIds: ['vertex-1'],
            },
          ],
        },
      }),
    ).toEqual([]);
  });
});
