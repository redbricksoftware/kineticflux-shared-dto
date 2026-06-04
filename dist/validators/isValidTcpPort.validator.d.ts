import { ValidationOptions } from 'class-validator';
/**
 * DTO-layer guard for TCP port fields that are carried as numeric STRINGS.
 *
 * Several credential DTOs store `port` as a string because CredentialSchemaDTO
 * has no integer field type; the materialiser coerces via `Number(port)` on
 * resolve. A bare `@Matches(/^\d{1,5}$/)` accepts semantically-invalid values
 * like `'0'`, `'00000'`, `'65536'`, and `'99999'` — all pass the regex but are
 * not valid TCP ports (must be 1-65535). Those slip through DTO validation,
 * get stored, and then fail opaquely at connection time (or get silently
 * coerced by some drivers to an ephemeral port).
 *
 * This validator parses the string with `parseInt(v, 10)` and range-checks
 * 1 <= n <= 65535. It stays string-typed (no `@Type(() => Number)` coercion),
 * so the field's declared `string` type and the downstream `Number(port)`
 * materialiser are unaffected.
 *
 * Usage:
 *   @IsString()
 *   @IsValidTcpPort()
 *   port: string;
 *
 * Audit ref: shared-dto-2 (2026-06-04 review).
 */
export declare function IsValidTcpPort(opts?: ValidationOptions): (object: object, propertyName: string) => void;
