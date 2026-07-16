var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
// ../shared-dto/src/components/component-drift.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
/**
 * Per-vertex drift info: this vertex's stamped manifest version is older than
 * the live manifest. Returned as a row in FlowComponentDriftDTO.drift.
 *
 * Spec: docs/superpowers/specs/2026-05-15-component-lifecycle-versioning-and-update-modal-design.md §3.5, §5.1
 */
export class FlowComponentDriftRow {
    vertexId;
    componentId;
    stampedVersion;
    liveVersion;
    hasBreaking;
    entries;
}
__decorate([
    ApiProperty({ description: 'xyflow node.id of the vertex with drift.', type: String }),
    __metadata("design:type", String)
], FlowComponentDriftRow.prototype, "vertexId", void 0);
__decorate([
    ApiProperty({ description: 'componentId from the vertex node.data.', type: String, example: 'http.request' }),
    __metadata("design:type", String)
], FlowComponentDriftRow.prototype, "componentId", void 0);
__decorate([
    ApiProperty({
        description: 'Version stamped on the vertex (treat-as-1 if absent on the row).',
        type: Number,
        example: 1,
    }),
    __metadata("design:type", Number)
], FlowComponentDriftRow.prototype, "stampedVersion", void 0);
__decorate([
    ApiProperty({
        description: 'Current manifest version of that component in the registry.',
        type: Number,
        example: 3,
    }),
    __metadata("design:type", Number)
], FlowComponentDriftRow.prototype, "liveVersion", void 0);
__decorate([
    ApiProperty({
        description: 'True iff any changelog entry strictly after stampedVersion and ≤ liveVersion has breaking=true.',
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], FlowComponentDriftRow.prototype, "hasBreaking", void 0);
__decorate([
    ApiProperty({
        description: 'All changelog entries strictly between stampedVersion (exclusive) and liveVersion (inclusive). Ascending by version. Each entry is a ComponentChangelogEntry: { version: number, breaking: boolean, summary: string, details?: string, releasedAt: string }.',
        type: 'array',
        isArray: true,
        items: {
            type: 'object',
            properties: {
                version: { type: 'number' },
                breaking: { type: 'boolean' },
                summary: { type: 'string' },
                details: { type: 'string' },
                releasedAt: { type: 'string', format: 'date' },
            },
            required: ['version', 'breaking', 'summary', 'releasedAt'],
        },
    }),
    __metadata("design:type", Array)
], FlowComponentDriftRow.prototype, "entries", void 0);
/**
 * Response payload for GET /organizations/:orgId/flows/:flowId/component-drift.
 */
export class FlowComponentDriftDTO {
    flowVersionId;
    computedAt;
    drift;
}
__decorate([
    ApiPropertyOptional({
        description: 'flowVersionId the drift was computed against — COALESCE(publishedVersionId, draftVersionId). Null if the flow has no versions yet.',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    __metadata("design:type", Object)
], FlowComponentDriftDTO.prototype, "flowVersionId", void 0);
__decorate([
    ApiProperty({
        description: 'When the drift snapshot was computed; clients use this to cache-bust.',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], FlowComponentDriftDTO.prototype, "computedAt", void 0);
__decorate([
    ApiProperty({
        description: 'Empty array iff the flow is fully up-to-date.',
        type: () => [FlowComponentDriftRow],
    }),
    __metadata("design:type", Array)
], FlowComponentDriftDTO.prototype, "drift", void 0);
/**
 * Response payload for GET /organizations/:orgId/flows/:flowId/component-drift.
 * Drift computed for BOTH versions so the canvas can distinguish "the flow I'm
 * editing is outdated" (draft) from "the running version is outdated" (published)
 * and escalate breaking changes missing from the running version. When a flow has
 * no published version, `published` carries flowVersionId:null + empty drift.
 */
export class FlowComponentDriftReportDTO {
    draft;
    published;
}
__decorate([
    ApiProperty({ description: 'Drift for the draft (editing) flow version.', type: () => FlowComponentDriftDTO }),
    __metadata("design:type", FlowComponentDriftDTO)
], FlowComponentDriftReportDTO.prototype, "draft", void 0);
__decorate([
    ApiProperty({ description: 'Drift for the published (running) flow version; empty drift + null flowVersionId when never published.', type: () => FlowComponentDriftDTO }),
    __metadata("design:type", FlowComponentDriftDTO)
], FlowComponentDriftReportDTO.prototype, "published", void 0);
/**
 * One row of GET /organizations/:orgId/flow-drift-summary — a flow that has
 * component-version drift on its draft and/or published version. Flows with no
 * drift are omitted from the response entirely (absent flowId ⇒ no drift).
 * Raw counts (not a derived severity) so the client derives severity with the
 * same helper the canvas pill uses.
 */
export class OrgFlowDriftSummaryRow {
    flowId;
    draftCount;
    publishedCount;
    publishedBreaking;
}
__decorate([
    ApiProperty({ description: 'Flow id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], OrgFlowDriftSummaryRow.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ description: 'Number of drifted component vertices in the DRAFT version (0 if no draft).', type: Number }),
    __metadata("design:type", Number)
], OrgFlowDriftSummaryRow.prototype, "draftCount", void 0);
__decorate([
    ApiProperty({ description: 'Number of drifted component vertices in the PUBLISHED version (0 if never published).', type: Number }),
    __metadata("design:type", Number)
], OrgFlowDriftSummaryRow.prototype, "publishedCount", void 0);
__decorate([
    ApiProperty({ description: 'True iff any drifted vertex in the PUBLISHED version has a breaking change in its changelog window.', type: Boolean }),
    __metadata("design:type", Boolean)
], OrgFlowDriftSummaryRow.prototype, "publishedBreaking", void 0);
/**
 * Response payload for GET /organizations/:orgId/flow-drift-summary.
 * `items` contains ONLY flows that have drift on either version.
 */
export class OrgFlowDriftSummaryDTO {
    items;
}
__decorate([
    ApiProperty({ description: 'Flows with drift; empty array when the whole org is up-to-date.', type: () => [OrgFlowDriftSummaryRow] }),
    __metadata("design:type", Array)
], OrgFlowDriftSummaryDTO.prototype, "items", void 0);
