/**
 * token-svc → svc wire shape. One row per org with at least one usage_event
 * in the rolling 7d window. Cost numbers travel as pg-bigint strings.
 */
export declare class CrossOrgCostRowDTO {
    orgId: string;
    spend24hCents: string;
    spend7dCents: string;
    eventCount24h: string;
    eventCount7d: string;
    unknownCostEventCount24h?: string;
    unknownCostEventCount7d?: string;
    lastEventAt: string | null;
}
/** token-svc envelope. */
export declare class CrossOrgCostSummaryDTO {
    items: CrossOrgCostRowDTO[];
    /**
     * Opaque base64url cursor for the next page; null when this is the last page.
     * The cross-org cost summary is backed by usage_rollups and returns at most
     * `limit` (default 100) rows per call — paginate with nextCursor.
     */
    nextCursor: string | null;
    asOf: string;
}
/** svc → web KPI region. */
export declare class PlatformCostUsageKpiDTO {
    totalSpend24hCents: string;
    totalComputeMs24h: string;
    activeOrgs24h: number;
}
/** svc → web per-org row. lastEventAt is null for compute-only orgs (no LLM events). */
export declare class PlatformCostUsageOrgRowDTO {
    organizationId: string;
    organizationName: string | null;
    spend24hCents: string;
    spend7dCents: string;
    eventCount7d: string;
    unknownCostEventCount24h?: string;
    unknownCostEventCount7d?: string;
    computeMs24h: string;
    computeMs7d: string;
    lastEventAt: string | null;
}
/** svc → web envelope. */
export declare class PlatformCostUsageSnapshotDTO {
    kpi: PlatformCostUsageKpiDTO;
    orgs: PlatformCostUsageOrgRowDTO[];
    topSpenders: PlatformCostUsageOrgRowDTO[];
    snapshotAt: string;
}
