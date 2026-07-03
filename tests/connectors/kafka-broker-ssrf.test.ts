/**
 * SSRF guard for KafkaSaslCredentialsDTO.brokers (comma-separated host:port).
 *
 * Audit ref: shared-dto-12 (2026-06-04 review).
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { KafkaSaslCredentialsDTO } from '../../src/connectors/credentials/kafka-sasl-credentials.dto.js';

const base = {
  saslMechanism: 'PLAIN' as const,
  username: 'my-kafka-user',
  password: 'super-secret',
  ssl: true,
};

async function brokerErrors(brokers: string): Promise<number> {
  const inst = plainToInstance(KafkaSaslCredentialsDTO, { ...base, brokers });
  const errs = await validate(inst);
  const e = errs.find((x) => x.property === 'brokers');
  return Object.keys(e?.constraints ?? {}).length;
}

describe('KafkaSaslCredentialsDTO.brokers — SSRF / format guard', () => {
  it('rejects an IMDS broker host (169.254.169.254)', async () => {
    expect(await brokerErrors('169.254.169.254:9092')).toBeGreaterThan(0);
  });

  it('rejects an IPv6 loopback broker (::1)', async () => {
    expect(await brokerErrors('::1:9092')).toBeGreaterThan(0);
  });

  it('rejects an RFC-1918 broker host', async () => {
    expect(await brokerErrors('10.0.0.5:9092')).toBeGreaterThan(0);
  });

  it('rejects when ANY broker in the list is private', async () => {
    expect(await brokerErrors('kafka.example.com:9092,127.0.0.1:9092')).toBeGreaterThan(0);
  });

  it('rejects a token with no port', async () => {
    expect(await brokerErrors('kafka.example.com')).toBeGreaterThan(0);
  });

  it('rejects a token with an out-of-range port', async () => {
    expect(await brokerErrors('kafka.example.com:99999')).toBeGreaterThan(0);
  });

  it('accepts a single public broker host:port', async () => {
    expect(await brokerErrors('kafka.example.com:9092')).toBe(0);
  });

  it('accepts a comma-separated list of public broker hosts', async () => {
    expect(await brokerErrors('kafka.example.com:9092,kafka2.example.com:9092')).toBe(0);
  });

  it('accepts a public IPv4 broker host', async () => {
    expect(await brokerErrors('8.8.8.8:9092')).toBe(0);
  });

  // DTO-SEC-003: numeric-encoded IP hosts used to bypass the blocklist because
  // ipaddr.isValid() returns false for them, so isBlockedIp() was never called.
  it('rejects a decimal-encoded loopback broker host (2130706433 = 127.0.0.1)', async () => {
    expect(await brokerErrors('2130706433:9092')).toBeGreaterThan(0);
  });

  it('rejects a hex-encoded loopback broker host (0x7f000001 = 127.0.0.1)', async () => {
    expect(await brokerErrors('0x7f000001:9092')).toBeGreaterThan(0);
  });

  it('rejects the localhost hostname as a broker host', async () => {
    expect(await brokerErrors('localhost:9092')).toBeGreaterThan(0);
  });

  it('rejects a bracketed IPv6 loopback broker ([::1]:9092)', async () => {
    expect(await brokerErrors('[::1]:9092')).toBeGreaterThan(0);
  });
});
