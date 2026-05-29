import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { IsPublicUrl } from '../../src/validators/isPublicUrl.validator.js';

// ── Minimal test class using the decorator ────────────────────────────────
class TestDto {
  @IsPublicUrl()
  url!: string;
}

class TestDtoHttpAllowed {
  @IsPublicUrl({ protocols: ['http', 'https'] })
  url!: string;
}

async function errCount(cls: new () => object, value: unknown): Promise<number> {
  const inst = plainToInstance(cls, { url: value });
  const errs = await validate(inst as object);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

describe('@IsPublicUrl()', () => {
  // ── scheme enforcement ──────────────────────────────────────────────────
  it('rejects non-http(s) schemes', async () => {
    for (const url of ['ftp://example.com/', 'file:///etc/passwd', 'javascript:alert(1)']) {
      expect(await errCount(TestDto, url)).toBeGreaterThan(0);
    }
  });

  it('accepts https by default', async () => {
    expect(await errCount(TestDto, 'https://example.com/')).toBe(0);
  });

  it('rejects http when only https is in protocol list', async () => {
    expect(await errCount(TestDto, 'http://example.com/')).toBeGreaterThan(0);
  });

  it('accepts http when protocols includes http', async () => {
    expect(await errCount(TestDtoHttpAllowed, 'http://example.com/')).toBe(0);
  });

  // ── embedded credentials ────────────────────────────────────────────────
  it('rejects URLs with embedded username/password', async () => {
    expect(await errCount(TestDto, 'https://user:pass@example.com/')).toBeGreaterThan(0);
    expect(await errCount(TestDto, 'https://user@example.com/')).toBeGreaterThan(0);
  });

  // ── literal private/loopback IPs ────────────────────────────────────────
  it('rejects IMDS address', async () => {
    expect(await errCount(TestDto, 'https://169.254.169.254/')).toBeGreaterThan(0);
  });

  it('rejects RFC-1918 IPs', async () => {
    for (const ip of ['10.0.0.1', '172.16.0.1', '192.168.1.1']) {
      expect(await errCount(TestDto, `https://${ip}/`)).toBeGreaterThan(0);
    }
  });

  it('rejects loopback IPs', async () => {
    for (const ip of ['127.0.0.1', '127.0.0.254']) {
      expect(await errCount(TestDto, `https://${ip}/`)).toBeGreaterThan(0);
    }
  });

  // ── valid public URLs pass ──────────────────────────────────────────────
  it('accepts a public IP URL', async () => {
    expect(await errCount(TestDto, 'https://93.184.216.34/')).toBe(0);
  });

  it('accepts a normal domain URL', async () => {
    expect(await errCount(TestDto, 'https://s3.amazonaws.com/')).toBe(0);
  });

  it('accepts a domain with a port', async () => {
    expect(await errCount(TestDto, 'https://example.com:8443/path')).toBe(0);
  });

  // ── invalid inputs ──────────────────────────────────────────────────────
  it('rejects non-string values', async () => {
    expect(await errCount(TestDto, 42)).toBeGreaterThan(0);
    expect(await errCount(TestDto, null)).toBeGreaterThan(0);
  });

  it('rejects malformed URLs', async () => {
    expect(await errCount(TestDto, 'not-a-url')).toBeGreaterThan(0);
    expect(await errCount(TestDto, '')).toBeGreaterThan(0);
  });
});
