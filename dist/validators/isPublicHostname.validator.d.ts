import { type ValidationOptions } from 'class-validator';
/**
 * DTO-layer check for a field that holds a BARE public hostname: no scheme,
 * port, path or credentials. Use it when the consumers build the URL (or open
 * the socket) themselves; use `@IsPublicUrl` when the field holds a full URL.
 *
 * Synchronous, so like `@IsPublicUrl` it blocks only loopback names and literal
 * private addresses (numeric encodings included). The point of egress must
 * still resolve and check the address.
 */
export declare function IsPublicHostname(validationOptions?: ValidationOptions): (object: object, propertyName: string) => void;
