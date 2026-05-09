import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { VertexResultStatusENUM } from '../shared/enums/flowRunVertexResult.enum';
import type {
  VertexErrorPayload,
  VertexIOSummary,
  VertexSkipReason,
} from './flowRunVertexResult.entity';

/**
 * Wire DTO for `GET /organizations/:orgId/runs/:flowRunId/vertex-results`.
 * Mirrors the entity field-for-field with timestamps serialized as ISO strings.
 */
export class FlowRunVertexResultDTO {
  @ApiProperty({ format: 'uuid' })
  flowRunVertexResultId: string;

  @ApiProperty({ format: 'uuid' })
  organizationId: string;

  @ApiProperty({ format: 'uuid' })
  flowRunId: string;

  @ApiProperty({ description: 'Author-assigned vertex id from the flow DAG' })
  vertexId: string;

  @ApiProperty({ description: 'Manifest componentId at run time, e.g. "slack.postMessage"' })
  componentId: string;

  @ApiPropertyOptional({ description: 'Vendor extracted from componentId, e.g. "slack"', nullable: true })
  vendor: string | null;

  @ApiProperty({ enum: VertexResultStatusENUM })
  status: VertexResultStatusENUM;

  @ApiPropertyOptional({ type: String, nullable: true, format: 'date-time' })
  startedAt: string | null;

  @ApiPropertyOptional({ type: String, nullable: true, format: 'date-time' })
  finishedAt: string | null;

  @ApiPropertyOptional({ type: Number, nullable: true })
  durationMs: number | null;

  @ApiPropertyOptional({ type: Object, nullable: true })
  inputSummary: VertexIOSummary | null;

  @ApiPropertyOptional({ type: Object, nullable: true })
  outputSummary: VertexIOSummary | null;

  @ApiPropertyOptional({ type: Object, nullable: true })
  error: VertexErrorPayload | null;

  @ApiPropertyOptional({ type: String, nullable: true })
  skipReason: VertexSkipReason | null;

  @ApiPropertyOptional({ type: String, nullable: true, format: 'uuid' })
  reusedFromRunId: string | null;

  @ApiProperty({ description: 'Monotonic per-run sequence; ORDER BY this for deterministic ordering' })
  eventSeq: string;

  @ApiProperty({ type: String, format: 'date-time' })
  createdAt: string;
}
