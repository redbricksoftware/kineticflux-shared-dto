import { ValidationOptions } from 'class-validator';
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
export declare function IsPublicUrl(opts?: IsPublicUrlOptions): (object: object, propertyName: string) => void;
