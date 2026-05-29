import { registerDecorator, ValidationOptions } from 'class-validator';
import ipaddr from 'ipaddr.js';
import { isBlockedIp } from '../network/isBlockedIp.js';

export interface IsPublicUrlOptions extends ValidationOptions {
  /**
   * Allowed URL schemes (without the colon). Defaults to ['https'].
   * Pass ['http', 'https'] for self-hosted services (e.g. Ollama).
   */
  protocols?: string[];
}

/**
 * DTO-layer defense: rejects non-http(s) schemes, embedded credentials,
 * and literal private/loopback IP hosts (RFC-1918, loopback, IMDS, etc.).
 *
 * This is a SYNCHRONOUS validator — it cannot do DNS resolution. It only
 * blocks literal IP addresses. For DNS-based SSRF protection, the runtime
 * must also call assertPublicUrlAsync() at the point of outbound fetch.
 *
 * Usage:
 *   @IsPublicUrl()                              // https-only (default)
 *   @IsPublicUrl({ protocols: ['http','https']}) // http allowed (self-hosted)
 *
 * Audit ref: 2026-05-29-shared-dto-findings.md HIGH-1 (G9)
 */
export function IsPublicUrl(opts?: IsPublicUrlOptions) {
  const protocols = opts?.protocols ?? ['https'];
  const { protocols: _p, ...validationOpts } = opts ?? {};

  return (object: object, propertyName: string) =>
    registerDecorator({
      name: 'isPublicUrl',
      target: object.constructor,
      propertyName,
      options: validationOpts,
      validator: {
        validate(v: unknown): boolean {
          if (typeof v !== 'string' || v.length === 0) return false;

          let u: URL;
          try {
            u = new URL(v);
          } catch {
            return false;
          }

          // Scheme must be in the allowed list (URL.protocol includes the colon).
          const allowedWithColon = protocols.map((p) => `${p}:`);
          if (!allowedWithColon.includes(u.protocol)) return false;

          // No embedded credentials.
          if (u.username || u.password) return false;

          // If the host is a literal IP, run it through the blocklist.
          // Strip IPv6 brackets that URL leaves on .hostname for [::1].
          let hostname = u.hostname.toLowerCase();
          if (hostname.startsWith('[') && hostname.endsWith(']')) {
            hostname = hostname.slice(1, -1);
          }
          if (ipaddr.isValid(hostname) && isBlockedIp(hostname)) return false;

          return true;
        },

        defaultMessage(): string {
          return `${propertyName}: must be a public ${protocols.join('/')} URL without embedded credentials or private IP addresses`;
        },
      },
    });
}
