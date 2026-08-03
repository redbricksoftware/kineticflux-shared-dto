import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayUnique, IsArray, IsEnum, IsOptional, IsString, IsUUID, Length, MaxLength, ValidateNested } from 'class-validator';
import { TemplateAttributionENUM } from '../shared/enums/templateAttribution.enum.js';
import { TemplateReportReasonENUM, TemplateReportStatusENUM } from '../shared/enums/templateReport.enum.js';
import { TemplateReviewStatusENUM } from '../shared/enums/templateReviewStatus.enum.js';
import { TemplateStatusENUM } from '../shared/enums/templateStatus.enum.js';
import type { FlowEdge, FlowNode } from '../runs/flow.entity.js';
import { CategoryRowDTO } from './category.entity.js';
import { BlankedFieldDTO } from './template.entity.js';
import type { PendingTemplateMetadata } from './pendingTemplateMetadata.js';
import type { TemplateScanVerdict } from './templateScanVerdict.js';

/** Body of POST /organizations/:orgId/templates/community (publish + publish-update). */
export class PublishCommunityTemplateDTO {
  @ApiProperty({ format: 'uuid' })
  @IsUUID()
  sourceFlowId!: string;

  @ApiProperty({ maxLength: 255 })
  @IsString()
  @MaxLength(255)
  name!: string;

  @ApiPropertyOptional({ maxLength: 1000 })
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  description?: string;

  @ApiPropertyOptional({ maxLength: 64 })
  @IsOptional()
  @IsString()
  @MaxLength(64)
  icon?: string;

  @ApiPropertyOptional({ maxLength: 32 })
  @IsOptional()
  @IsString()
  @MaxLength(32)
  gradient?: string;

  @ApiPropertyOptional({ type: [BlankedFieldDTO] })
  @IsOptional()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => BlankedFieldDTO)
  blankedFields?: BlankedFieldDTO[];

  @ApiPropertyOptional({ type: [String], format: 'uuid' })
  @IsOptional()
  @IsArray()
  @IsUUID(undefined, { each: true })
  @ArrayUnique()
  categoryIds?: string[];

  @ApiProperty({ enum: TemplateAttributionENUM })
  @IsEnum(TemplateAttributionENUM)
  attribution!: TemplateAttributionENUM;
}

/** Cross-org catalog card. NEVER carries organizationId / publishedByUserId / scanVerdict (spec §5, §9). */
export class CommunityTemplateRowDTO {
  @ApiProperty({ format: 'uuid' }) templateId!: string;
  @ApiProperty() name!: string;
  @ApiPropertyOptional() description!: string | null;
  @ApiPropertyOptional() icon!: string | null;
  @ApiPropertyOptional() gradient!: string | null;
  @ApiProperty({ type: [CategoryRowDTO] }) categories!: CategoryRowDTO[];
  /** Org display name when attribution=ORG_NAME; null when ANONYMOUS. */
  @ApiPropertyOptional() attributionLabel!: string | null;
  @ApiProperty({ type: 'integer' }) installCount!: number;
  @ApiProperty({ type: 'integer' }) thumbsUpCount!: number;
  @ApiProperty() viewerHasThumbsUp!: boolean;
  @ApiPropertyOptional({ type: 'string', format: 'date-time' }) approvedAt!: string | null;
  @ApiProperty({ type: 'string', format: 'date-time' }) createdAt!: string;
}

export class CommunityTemplateDetailDTO extends CommunityTemplateRowDTO {
  @ApiProperty({ type: 'array', items: { type: 'object', additionalProperties: true } })
  nodes!: FlowNode[];
  @ApiProperty({ type: 'array', items: { type: 'object', additionalProperties: true } })
  edges!: FlowEdge[];
}

export class CommunityTemplateListResponseDTO {
  @ApiProperty({ type: [CommunityTemplateRowDTO] }) items!: CommunityTemplateRowDTO[];
  @ApiPropertyOptional({ type: 'string', nullable: true }) nextCursor!: string | null;
}

/** Publisher's own view — sees all statuses + reviewNote (spec §4, §6). */
export class MyCommunityTemplateRowDTO {
  @ApiProperty({ format: 'uuid' }) templateId!: string;
  @ApiProperty() name!: string;
  @ApiPropertyOptional() description!: string | null;
  @ApiProperty({ enum: TemplateStatusENUM }) status!: TemplateStatusENUM;
  @ApiProperty({ enum: TemplateReviewStatusENUM }) reviewStatus!: TemplateReviewStatusENUM;
  @ApiPropertyOptional({ enum: TemplateReviewStatusENUM }) pendingReviewStatus!: TemplateReviewStatusENUM | null;
  @ApiPropertyOptional() reviewNote!: string | null;
  @ApiProperty({ enum: TemplateAttributionENUM }) attribution!: TemplateAttributionENUM;
  @ApiProperty({ type: 'integer' }) installCount!: number;
  @ApiProperty({ type: 'integer' }) reportCount!: number;
  @ApiProperty({ type: 'integer' }) thumbsUpCount!: number;
  @ApiProperty({ type: 'string', format: 'date-time' }) createdAt!: string;
  @ApiProperty({ type: 'string', format: 'date-time' }) updatedAt!: string;
}

export class ReportTemplateDTO {
  @ApiProperty({ enum: TemplateReportReasonENUM })
  @IsEnum(TemplateReportReasonENUM)
  reason!: TemplateReportReasonENUM;

  @ApiPropertyOptional({ maxLength: 2000 })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  note?: string;
}

export class RejectCommunityTemplateDTO {
  @ApiProperty({ minLength: 1, maxLength: 2000, description: 'Shown to the publisher.' })
  @IsString()
  @Length(1, 2000)
  reason!: string;
}

export class TemplateReportRowDTO {
  @ApiProperty({ format: 'uuid' }) reportId!: string;
  @ApiProperty({ format: 'uuid' }) templateId!: string;
  @ApiProperty({ format: 'uuid' }) reportedByUserId!: string;
  @ApiProperty({ format: 'uuid' }) organizationId!: string;
  @ApiProperty({ enum: TemplateReportReasonENUM }) reason!: TemplateReportReasonENUM;
  @ApiPropertyOptional() note!: string | null;
  @ApiProperty({ enum: TemplateReportStatusENUM }) status!: TemplateReportStatusENUM;
  @ApiPropertyOptional({ format: 'uuid' }) resolvedByUserId!: string | null;
  @ApiProperty({ type: 'string', format: 'date-time' }) createdAt!: string;
}

/** Admin review queue row — the ONLY DTO that carries scanVerdict / publisher identity. */
export class AdminCommunityTemplateRowDTO {
  @ApiProperty({ format: 'uuid' }) templateId!: string;
  @ApiProperty() name!: string;
  @ApiPropertyOptional() description!: string | null;
  @ApiProperty({ format: 'uuid' }) organizationId!: string;
  @ApiProperty() organizationName!: string;
  @ApiProperty({ format: 'uuid' }) publishedByUserId!: string;
  @ApiProperty({ enum: TemplateAttributionENUM }) attribution!: TemplateAttributionENUM;
  @ApiProperty({ enum: TemplateReviewStatusENUM }) reviewStatus!: TemplateReviewStatusENUM;
  @ApiPropertyOptional({ enum: TemplateReviewStatusENUM }) pendingReviewStatus!: TemplateReviewStatusENUM | null;
  @ApiPropertyOptional({ type: 'object', additionalProperties: true }) scanVerdict!: TemplateScanVerdict | null;
  @ApiPropertyOptional({ type: 'object', additionalProperties: true }) pendingScanVerdict!: TemplateScanVerdict | null;
  /**
   * SVC-SEC-242 — the staged name/description/icon/gradient/attribution of an
   * update awaiting review. Admin-only, and REQUIRED here: a moderator cannot
   * make an approve/reject call on text they cannot see, and since the update
   * path no longer publishes metadata ahead of the scan, the top-level `name`
   * and `description` on this row are the CURRENT LIVE ones, not the proposed
   * ones. Null when no update is staged.
   */
  @ApiPropertyOptional({ type: 'object', additionalProperties: true }) pendingMetadata!: PendingTemplateMetadata | null;
  @ApiPropertyOptional() reviewNote!: string | null;
  @ApiProperty({ type: 'integer' }) installCount!: number;
  @ApiProperty({ type: 'integer' }) reportCount!: number;
  @ApiProperty({ type: 'integer' }) openReportOrgCount!: number;
  @ApiProperty({ type: 'string', format: 'date-time' }) createdAt!: string;
  @ApiProperty({ type: 'string', format: 'date-time' }) updatedAt!: string;
}
