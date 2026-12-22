import 'reflect-metadata';
import ipaddr from 'ipaddr.js';
import { getMetadataArgsStorage, type ValueTransformer } from 'typeorm';
import { Agent } from '../../src/agents/agent.entity.js';

// shared-dto-001-01: Postgres prints a full-length inet without its netmask, so
// '203.0.113.5/32' is read back as '203.0.113.5', which parseCIDR rejects.
describe('Agent.egressIpAllowlist column transformer', () => {
  const column = getMetadataArgsStorage().columns.find((c) => c.target === Agent && c.propertyName === 'egressIpAllowlist');
  const transformer = column?.options.transformer as ValueTransformer;

  it('restores the prefix Postgres drops for single hosts, leaving networks unchanged', () => {
    const read = transformer.from(['203.0.113.5', '2001:db8::1', '10.0.0.0/8', '2001:db8::/32']) as string[];
    expect(read).toEqual(['203.0.113.5/32', '2001:db8::1/128', '10.0.0.0/8', '2001:db8::/32']);
    for (const cidr of read) expect(() => ipaddr.parseCIDR(cidr)).not.toThrow();
  });

  it('keeps null and empty lists, and writes values unchanged', () => {
    expect(transformer.from(null)).toBeNull();
    expect(transformer.from([])).toEqual([]);
    expect(transformer.to(['203.0.113.5/32'])).toEqual(['203.0.113.5/32']);
    expect(transformer.to(undefined)).toBeUndefined();
  });
});
