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
 * `runner agent register`. Both paths set `capabilities` at registration
 * and refresh it on each heartbeat.
 *
 * Cloud workers: selfHosted = false, capabilities = [S3, SFTP]
 * On-prem agents: selfHosted = true,  capabilities = [S3, SFTP, LOCAL_FS]
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §3.1
 *
 * TENANCY — runners are PLATFORM-GLOBAL by design; there is NO `organizationId`
 * column, and this is intentional (audit ref: shared-dto-1, 2026-06-04 review).
 * A Runner row is a worker/agent registration record, not a tenant entity.
 * Cloud workers are shared across all orgs; on-prem agents belong to a customer
 * deployment but register against the shared control plane. The `MissingOrgFilterGuard`
 * does NOT apply to `runners` queries — there is no org column for it to require.
 *
 * Dispatch authorization is enforced on the OWNING `FlowRun`, never on the Runner:
 * a run is org-scoped via `FlowRun.organizationId`, the dispatch path verifies the
 * caller's org owns the FlowRun, and only THEN is a runner selected by capability
 * (`selfHosted` + `capabilities`). The Runner lookup is a capability match, not
 * a tenant-data read, so it carries no cross-org leakage risk. Do NOT add a guard or
 * ESLint rule that expects `runners.organizationId` to exist.
 */
export declare class Runner {
    runnerId: string;
    hostname: string;
    selfHosted: boolean;
    capabilities: RunnerCapabilityENUM[] | null;
    lastHeartbeatAt: Date | null;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
