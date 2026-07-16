import type { ComponentChangelogEntry } from './component-changelog.dto.js';
/**
 * Per-vertex drift info: this vertex's stamped manifest version is older than
 * the live manifest. Returned as a row in FlowComponentDriftDTO.drift.
 *
 * Spec: docs/superpowers/specs/2026-05-15-component-lifecycle-versioning-and-update-modal-design.md §3.5, §5.1
 */
export declare class FlowComponentDriftRow {
    vertexId: string;
    componentId: string;
    stampedVersion: number;
    liveVersion: number;
    hasBreaking: boolean;
    entries: ComponentChangelogEntry[];
}
/**
 * Response payload for GET /organizations/:orgId/flows/:flowId/component-drift.
 */
export declare class FlowComponentDriftDTO {
    flowVersionId: string | null;
    computedAt: string;
    drift: FlowComponentDriftRow[];
}
/**
 * Response payload for GET /organizations/:orgId/flows/:flowId/component-drift.
 * Drift computed for BOTH versions so the canvas can distinguish "the flow I'm
 * editing is outdated" (draft) from "the running version is outdated" (published)
 * and escalate breaking changes missing from the running version. When a flow has
 * no published version, `published` carries flowVersionId:null + empty drift.
 */
export declare class FlowComponentDriftReportDTO {
    draft: FlowComponentDriftDTO;
    published: FlowComponentDriftDTO;
}
/**
 * One row of GET /organizations/:orgId/flow-drift-summary — a flow that has
 * component-version drift on its draft and/or published version. Flows with no
 * drift are omitted from the response entirely (absent flowId ⇒ no drift).
 * Raw counts (not a derived severity) so the client derives severity with the
 * same helper the canvas pill uses.
 */
export declare class OrgFlowDriftSummaryRow {
    flowId: string;
    draftCount: number;
    publishedCount: number;
    publishedBreaking: boolean;
}
/**
 * Response payload for GET /organizations/:orgId/flow-drift-summary.
 * `items` contains ONLY flows that have drift on either version.
 */
export declare class OrgFlowDriftSummaryDTO {
    items: OrgFlowDriftSummaryRow[];
}
