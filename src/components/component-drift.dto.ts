// ../shared-dto/src/components/component-drift.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { ComponentChangelogEntry } from './component-changelog.dto.js';

/**
 * Per-vertex drift info: this vertex's stamped manifest version is older than
 * the live manifest. Returned as a row in FlowComponentDriftDTO.drift.
 *
 * Spec: docs/superpowers/specs/2026-05-15-component-lifecycle-versioning-and-update-modal-design.md §3.5, §5.1
 */
export class FlowComponentDriftRow {
  @ApiProperty({ description: 'xyflow node.id of the vertex with drift.', type: String })
  vertexId!: string;

  @ApiProperty({ description: 'componentId from the vertex node.data.', type: String, example: 'http.request' })
  componentId!: string;

  @ApiProperty({
    description: 'Version stamped on the vertex (treat-as-1 if absent on the row).',
    type: Number,
    example: 1,
  })
  stampedVersion!: number;

  @ApiProperty({
    description: 'Current manifest version of that component in the registry.',
    type: Number,
    example: 3,
  })
  liveVersion!: number;

  @ApiProperty({
    description:
      'True iff any changelog entry strictly after stampedVersion and ≤ liveVersion has breaking=true.',
    type: Boolean,
  })
  hasBreaking!: boolean;

  @ApiProperty({
    description:
      'All changelog entries strictly between stampedVersion (exclusive) and liveVersion (inclusive). Ascending by version. Each entry is a ComponentChangelogEntry: { version: number, breaking: boolean, summary: string, details?: string, releasedAt: string }.',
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
  })
  entries!: ComponentChangelogEntry[];
}

/**
 * Response payload for GET /organizations/:orgId/flows/:flowId/component-drift.
 */
export class FlowComponentDriftDTO {
  @ApiPropertyOptional({
    description:
      'flowVersionId the drift was computed against — COALESCE(publishedVersionId, draftVersionId). Null if the flow has no versions yet.',
    type: String,
    format: 'uuid',
    nullable: true,
  })
  flowVersionId!: string | null;

  @ApiProperty({
    description: 'When the drift snapshot was computed; clients use this to cache-bust.',
    type: String,
    format: 'date-time',
  })
  computedAt!: string;

  @ApiProperty({
    description: 'Empty array iff the flow is fully up-to-date.',
    type: () => [FlowComponentDriftRow],
  })
  drift!: FlowComponentDriftRow[];
}

/**
 * Response payload for GET /organizations/:orgId/flows/:flowId/component-drift.
 * Drift computed for BOTH versions so the canvas can distinguish "the flow I'm
 * editing is outdated" (draft) from "the running version is outdated" (published)
 * and escalate breaking changes missing from the running version. When a flow has
 * no published version, `published` carries flowVersionId:null + empty drift.
 */
export class FlowComponentDriftReportDTO {
  @ApiProperty({ description: 'Drift for the draft (editing) flow version.', type: () => FlowComponentDriftDTO })
  draft!: FlowComponentDriftDTO;

  @ApiProperty({ description: 'Drift for the published (running) flow version; empty drift + null flowVersionId when never published.', type: () => FlowComponentDriftDTO })
  published!: FlowComponentDriftDTO;
}
