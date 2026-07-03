import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { IsPublicHost } from '../../src/validators/isPublicHost.validator.js';

class TestDto {
  @IsPublicHost()
  host!: string;
}

class TestDtoWithDevAllowlist {
  @IsPublicHost({ devAllowlist: ['localhost', '127.0.0.1', 'host.docker.internal'] })
  host!: string;
}

async function errCount(cls: new () => object, value: unknown): Promise<number> {
  const inst = plainToInstance(cls, { host: value });
  const errs = await validate(inst as object);
  return errs.reduce((n, e) => n + Object.keys(e.constraints ?? {}).length, 0);
}

describe('@IsPublicHost()', () => {
  it('accepts a public DNS name', async () => {
    expect(await errCount(TestDto, 'db.example.com')).toBe(0);
  });

  it('accepts a public IPv4 address', async () => {
    expect(await errCount(TestDto, '93.184.216.34')).toBe(0);
  });

  it('rejects RFC-1918 / loopback / IMDS literal IPs', async () => {
    for (const host of ['10.0.0.1', '172.16.0.1', '192.168.1.1', '127.0.0.1', '169.254.169.254']) {
      expect(await errCount(TestDto, host)).toBeGreaterThan(0);
    }
  });

  it('rejects numeric-encoded loopback IPs', async () => {
    for (const host of ['2130706433', '0x7f000001', '0177.0.0.1', '127.1']) {
      expect(await errCount(TestDto, host)).toBeGreaterThan(0);
    }
  });

  it('rejects the localhost hostname family', async () => {
    for (const host of ['localhost', 'foo.localhost', 'localhost.localdomain']) {
      expect(await errCount(TestDto, host)).toBeGreaterThan(0);
    }
  });

  it('rejects non-string values', async () => {
    expect(await errCount(TestDto, 42)).toBeGreaterThan(0);
    expect(await errCount(TestDto, '')).toBeGreaterThan(0);
  });

  describe('devAllowlist', () => {
    const originalEnv = process.env.NODE_ENV;
    afterEach(() => {
      process.env.NODE_ENV = originalEnv;
    });

    it('allows a listed dev host outside production', async () => {
      process.env.NODE_ENV = 'development';
      expect(await errCount(TestDtoWithDevAllowlist, 'localhost')).toBe(0);
      expect(await errCount(TestDtoWithDevAllowlist, '127.0.0.1')).toBe(0);
      expect(await errCount(TestDtoWithDevAllowlist, 'host.docker.internal')).toBe(0);
    });

    it('still rejects a NON-allowlisted private host outside production', async () => {
      process.env.NODE_ENV = 'development';
      expect(await errCount(TestDtoWithDevAllowlist, '192.168.1.1')).toBeGreaterThan(0);
    });

    it('rejects a listed dev host IN production', async () => {
      process.env.NODE_ENV = 'production';
      expect(await errCount(TestDtoWithDevAllowlist, 'localhost')).toBeGreaterThan(0);
      expect(await errCount(TestDtoWithDevAllowlist, '127.0.0.1')).toBeGreaterThan(0);
    });
  });
});
