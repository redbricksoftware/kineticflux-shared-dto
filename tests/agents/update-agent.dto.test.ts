import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { UpdateAgentDto } from '../../src/agents/dto/create-agent.dto.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(UpdateAgentDto, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

describe('UpdateAgentDto (N18)', () => {
  it('accepts an empty patch (all fields optional)', async () => {
    expect(await violations({})).toEqual([]);
  });

  it('accepts a name-only patch', async () => {
    expect(await violations({ name: 'Updated Agent' })).toEqual([]);
  });

  it('accepts a description-only patch', async () => {
    expect(await violations({ description: 'New description' })).toEqual([]);
  });

  it('accepts an egressIpAllowlist-only patch', async () => {
    expect(await violations({ egressIpAllowlist: ['10.0.0.0/8'] })).toEqual([]);
  });

  it('still rejects an invalid CIDR in the allowlist', async () => {
    const v = await violations({ egressIpAllowlist: ['0.0.0.0/0'] });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('egressIpAllowlist');
  });
});
