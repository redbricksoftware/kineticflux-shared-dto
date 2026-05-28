import { assertPublicUrlAsync } from '../../src/network/assertPublicUrl';

describe('assertPublicUrlAsync', () => {
  it('rejects http://169.254.169.254 (IMDS)', async () => {
    await expect(assertPublicUrlAsync('http://169.254.169.254/latest/meta-data/', 'url')).rejects.toThrow(/blocked/i);
  });

  it('rejects rfc-1918 IPs', async () => {
    for (const ip of ['10.0.0.1', '172.16.0.1', '192.168.1.1']) {
      await expect(assertPublicUrlAsync(`http://${ip}/`, 'url')).rejects.toThrow(/blocked/i);
    }
  });

  it('rejects loopback and localhost', async () => {
    for (const h of ['127.0.0.1', '::1', 'localhost']) {
      await expect(assertPublicUrlAsync(`http://${h}/`, 'url')).rejects.toThrow(/blocked/i);
    }
  });

  it('rejects numeric IPv4 encodings that decode to loopback (decimal/hex/octal)', async () => {
    for (const h of ['2130706433', '0x7f000001', '0x7f.0.0.1', '017700000001']) {
      await expect(assertPublicUrlAsync(`http://${h}/`, 'url')).rejects.toThrow(/blocked/i);
    }
  });

  it('rejects IPv4-mapped IPv6 to a private v4', async () => {
    await expect(assertPublicUrlAsync('http://[::ffff:10.0.0.1]/', 'url')).rejects.toThrow(/blocked/i);
  });

  it('rejects public DNS name that resolves to private IP (DNS rebinding)', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([{ address: '10.0.0.1', family: 4 }] as any);
    await expect(assertPublicUrlAsync('http://rebind.example.test/', 'url')).rejects.toThrow(/blocked/i);
    spy.mockRestore();
  });

  it('rejects when ANY resolved address is private (multi-A record)', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([
      { address: '93.184.216.34', family: 4 },
      { address: '127.0.0.1', family: 4 },
    ] as any);
    await expect(assertPublicUrlAsync('http://mixed.example.test/', 'url')).rejects.toThrow(/blocked/i);
    spy.mockRestore();
  });

  it('accepts a regular https URL with a public IP', async () => {
    const dns = await import('node:dns/promises');
    const spy = jest.spyOn(dns, 'lookup').mockResolvedValue([{ address: '93.184.216.34', family: 4 }] as any);
    await expect(assertPublicUrlAsync('https://example.com/', 'url')).resolves.toBeUndefined();
    spy.mockRestore();
  });

  it('rejects unknown schemes', async () => {
    await expect(assertPublicUrlAsync('file:///etc/passwd', 'url')).rejects.toThrow(/scheme/i);
    await expect(assertPublicUrlAsync('javascript:alert(1)', 'url')).rejects.toThrow(/scheme/i);
  });

  it('rejects URLs with embedded credentials', async () => {
    await expect(assertPublicUrlAsync('https://user:pass@example.com/', 'url')).rejects.toThrow(/credentials/i);
  });
});
