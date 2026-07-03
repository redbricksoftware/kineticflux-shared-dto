import { ValidationOptions } from 'class-validator';
export interface IsPublicHostOptions extends ValidationOptions {
    /**
     * Hostnames/IPs to allow through unconditionally OUTSIDE production
     * (`NODE_ENV !== 'production'`), for a documented local-dev convenience —
     * e.g. a local Mailpit/MailHog SMTP relay on 'localhost'. Compared
     * case-insensitively. In production these are rejected like any other
     * blocked host. Mirrors runner's `smtp-send-email.component.ts` DEV_HOSTS
     * allowlist so the DTO-layer guard cannot be MORE restrictive than the
     * runtime one it backstops (that would break the exact local-dev workflow
     * the runtime allowlist exists for). Default: none.
     */
    devAllowlist?: readonly string[];
}
/**
 * DTO-layer SSRF guard for a BARE hostname/IP field (no URL scheme, no port —
 * those are separate fields on these DTOs). Rejects the 'localhost' hostname
 * family and any literal IP (including numeric-encoded decimal/hex/octal/
 * dotted-mixed forms) in `isBlockedIp`'s private/loopback/link-local/IMDS
 * blocklist. A real DNS name is accepted here regardless of what it resolves
 * to — this is SYNCHRONOUS and cannot do DNS resolution, so it cannot catch
 * DNS-rebinding; that is the runtime's job (see below).
 *
 * DTO-SEC-005: SFTP/SMTP/MySQL/MSSQL/Postgres/Redis/RabbitMQ credential DTOs
 * used to have NO SSRF guard on their host field at all — unlike Kafka
 * (`@IsPublicBrokerList`) and LDAP/Databricks/Ollama (`@IsPublicUrl`), which
 * already reject private IPs. This closes that DTO-layer gap. It does not
 * tighten runtime behavior: runner's `assertPublicHost` /
 * `resolveAndValidateDbHost` already hard-reject private/loopback/link-local/
 * CGNAT/metadata addresses at actual connect time for all seven connector
 * types (verified before applying this decorator, so no previously-working
 * private-network use case is broken) — this decorator just moves that same
 * rejection from connect-time to save-time. The one runtime exception is
 * SMTP's dev-only Mailpit/MailHog allowlist; pass `devAllowlist` to mirror it
 * exactly rather than being stricter than the runtime guard it backstops.
 *
 * Usage:
 *   @IsPublicHost()
 *   @IsPublicHost({ devAllowlist: ['localhost', '127.0.0.1', 'host.docker.internal'] })
 */
export declare function IsPublicHost(opts?: IsPublicHostOptions): (object: object, propertyName: string) => void;
