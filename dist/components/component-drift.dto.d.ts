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
