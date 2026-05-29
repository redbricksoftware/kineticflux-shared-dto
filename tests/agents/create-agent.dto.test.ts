import 'reflect-metadata';
import { validate } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateAgentDto } from '../../src/agents/dto/create-agent.dto.js';

async function violations(payload: unknown) {
  const dto = plainToInstance(CreateAgentDto, payload);
  const errs = await validate(dto as object, { whitelist: true });
  return errs.map((e) => ({ property: e.property, constraints: e.constraints }));
}

describe('CreateAgentDto.egressIpAllowlist (isCidrList)', () => {
  it('accepts an omitted allowlist', async () => {
    expect(await violations({ name: 'Agent' })).toEqual([]);
  });

  it('accepts an empty allowlist', async () => {
    expect(await violations({ name: 'Agent', egressIpAllowlist: [] })).toEqual([]);
  });

  it('accepts a valid IPv4 CIDR', async () => {
    expect(await violations({ name: 'Agent', egressIpAllowlist: ['10.0.0.0/8'] })).toEqual([]);
  });

  it('accepts a valid IPv6 CIDR', async () => {
    expect(await violations({ name: 'Agent', egressIpAllowlist: ['2001:db8::/32'] })).toEqual([]);
  });

  it('rejects 0.0.0.0/0 (matches everything — no-op allowlist)', async () => {
    const v = await violations({ name: 'Agent', egressIpAllowlist: ['0.0.0.0/0'] });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('egressIpAllowlist');
  });

  it('rejects ::/0 (matches everything — no-op allowlist)', async () => {
    const v = await violations({ name: 'Agent', egressIpAllowlist: ['::/0'] });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('egressIpAllowlist');
  });

  it('rejects a non-CIDR string', async () => {
    const v = await violations({ name: 'Agent', egressIpAllowlist: ['not-a-cidr'] });
    expect(v.length).toBeGreaterThan(0);
    expect(v[0]?.property).toBe('egressIpAllowlist');
  });
});
