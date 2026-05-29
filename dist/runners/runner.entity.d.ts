import { RunnerCapabilityENUM } from '../shared/enums/runner-capability.enum.js';
/**
 * Runner / agent registration row.
 *
 * DRIFT NOTE: This entity was created alongside the Artifact Storage Phase 1
 * spec (`meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md`).
 * The spec assumes a pre-existing runner registration row (§3.1); no such row
 * existed in shared-dto before this commit. svc will need a migration to
 * create the `runners` table when this entity is consumed.
 *
 * Cloud workers register via their startup RPC; on-prem agents register via
 * `runner agent register`. Both paths set `capabilitiesJson` at registration
 * and refresh it on each heartbeat.
 *
 * Cloud workers: selfHosted = false, capabilities = [S3, SFTP]
 * On-prem agents: selfHosted = true,  capabilities = [S3, SFTP, LOCAL_FS]
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §3.1
 */
export declare class Runner {
    runnerId: string;
    hostname: string;
    selfHosted: boolean;
    capabilitiesJson: RunnerCapabilityENUM[] | null;
    lastHeartbeatAt: Date | null;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
