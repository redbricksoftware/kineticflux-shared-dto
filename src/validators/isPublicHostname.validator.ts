import { registerDecorator, type ValidationOptions } from 'class-validator';
import { isLiteralHostBlocked } from '../network/hostnameGuard.js';

/** One DNS label: 1-63 letters, digits or interior hyphens. */
const DNS_LABEL = '[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?';
const DOTTED_HOSTNAME = new RegExp(`^${DNS_LABEL}(?:\\.${DNS_LABEL})+$`, 'i');

/**
 * DTO-layer check for a field that holds a BARE public hostname: no scheme,
 * port, path or credentials. Use it when the consumers build the URL (or open
 * the socket) themselves; use `@IsPublicUrl` when the field holds a full URL.
 *
 * Synchronous, so like `@IsPublicUrl` it blocks only loopback names and literal
 * private addresses (numeric encodings included). The point of egress must
 * still resolve and check the address.
 */
export function IsPublicHostname(validationOptions?: ValidationOptions) {
  return (object: object, propertyName: string) =>
    registerDecorator({
      name: 'isPublicHostname',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(v: unknown): boolean {
          return typeof v === 'string' && v.length <= 253 && DOTTED_HOSTNAME.test(v) && !isLiteralHostBlocked(v.toLowerCase());
        },
        defaultMessage(): string {
          return `${propertyName}: must be a public hostname without a scheme, port or path (e.g. "example.com", not "https://example.com/")`;
        },
      },
    });
}
