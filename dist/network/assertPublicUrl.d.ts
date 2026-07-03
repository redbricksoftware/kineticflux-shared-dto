export interface PublicUrlOptions {
    allowedSchemes?: ReadonlySet<string>;
    /** default true — reject 'localhost' and *.localhost regardless of resolution */
    rejectLoopbackHostname?: boolean;
    /** DNS lookup deadline in ms for the DNS-name branch of assertPublicUrlAsync. Default 3000. */
    dnsTimeoutMs?: number;
}
export declare function assertPublicUrlAsync(rawUrl: string, field: string, options?: PublicUrlOptions): Promise<void>;
/** Sync variant — catches literal/numeric IPs and loopback names but cannot resolve DNS (misses rebinding). Use only where async is impossible. */
export declare function assertPublicUrlSync(rawUrl: string, field: string, options?: PublicUrlOptions): void;
