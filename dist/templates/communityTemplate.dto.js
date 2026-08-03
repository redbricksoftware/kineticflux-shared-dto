var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayUnique, IsArray, IsEnum, IsOptional, IsString, IsUUID, Length, MaxLength, ValidateNested } from 'class-validator';
import { TemplateAttributionENUM } from '../shared/enums/templateAttribution.enum.js';
import { TemplateReportReasonENUM, TemplateReportStatusENUM } from '../shared/enums/templateReport.enum.js';
import { TemplateReviewStatusENUM } from '../shared/enums/templateReviewStatus.enum.js';
import { TemplateStatusENUM } from '../shared/enums/templateStatus.enum.js';
import { CategoryRowDTO } from './category.entity.js';
import { BlankedFieldDTO } from './template.entity.js';
/** Body of POST /organizations/:orgId/templates/community (publish + publish-update). */
export class PublishCommunityTemplateDTO {
    sourceFlowId;
    name;
    description;
    icon;
    gradient;
    blankedFields;
    categoryIds;
    attribution;
}
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], PublishCommunityTemplateDTO.prototype, "sourceFlowId", void 0);
__decorate([
    ApiProperty({ maxLength: 255 }),
    IsString(),
    MaxLength(255),
    __metadata("design:type", String)
], PublishCommunityTemplateDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: 1000 }),
    IsOptional(),
    IsString(),
    MaxLength(1000),
    __metadata("design:type", String)
], PublishCommunityTemplateDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: 64 }),
    IsOptional(),
    IsString(),
    MaxLength(64),
    __metadata("design:type", String)
], PublishCommunityTemplateDTO.prototype, "icon", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: 32 }),
    IsOptional(),
    IsString(),
    MaxLength(32),
    __metadata("design:type", String)
], PublishCommunityTemplateDTO.prototype, "gradient", void 0);
__decorate([
    ApiPropertyOptional({ type: [BlankedFieldDTO] }),
    IsOptional(),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => BlankedFieldDTO),
    __metadata("design:type", Array)
], PublishCommunityTemplateDTO.prototype, "blankedFields", void 0);
__decorate([
    ApiPropertyOptional({ type: [String], format: 'uuid' }),
    IsOptional(),
    IsArray(),
    IsUUID(undefined, { each: true }),
    ArrayUnique(),
    __metadata("design:type", Array)
], PublishCommunityTemplateDTO.prototype, "categoryIds", void 0);
__decorate([
    ApiProperty({ enum: TemplateAttributionENUM }),
    IsEnum(TemplateAttributionENUM),
    __metadata("design:type", String)
], PublishCommunityTemplateDTO.prototype, "attribution", void 0);
/** Cross-org catalog card. NEVER carries organizationId / publishedByUserId / scanVerdict (spec §5, §9). */
export class CommunityTemplateRowDTO {
    templateId;
    name;
    description;
    icon;
    gradient;
    categories;
    /** Org display name when attribution=ORG_NAME; null when ANONYMOUS. */
    attributionLabel;
    installCount;
    thumbsUpCount;
    viewerHasThumbsUp;
    approvedAt;
    createdAt;
}
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], CommunityTemplateRowDTO.prototype, "templateId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], CommunityTemplateRowDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], CommunityTemplateRowDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], CommunityTemplateRowDTO.prototype, "icon", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], CommunityTemplateRowDTO.prototype, "gradient", void 0);
__decorate([
    ApiProperty({ type: [CategoryRowDTO] }),
    __metadata("design:type", Array)
], CommunityTemplateRowDTO.prototype, "categories", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], CommunityTemplateRowDTO.prototype, "attributionLabel", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], CommunityTemplateRowDTO.prototype, "installCount", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], CommunityTemplateRowDTO.prototype, "thumbsUpCount", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], CommunityTemplateRowDTO.prototype, "viewerHasThumbsUp", void 0);
__decorate([
    ApiPropertyOptional({ type: 'string', format: 'date-time' }),
    __metadata("design:type", Object)
], CommunityTemplateRowDTO.prototype, "approvedAt", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], CommunityTemplateRowDTO.prototype, "createdAt", void 0);
export class CommunityTemplateDetailDTO extends CommunityTemplateRowDTO {
    nodes;
    edges;
}
__decorate([
    ApiProperty({ type: 'array', items: { type: 'object', additionalProperties: true } }),
    __metadata("design:type", Array)
], CommunityTemplateDetailDTO.prototype, "nodes", void 0);
__decorate([
    ApiProperty({ type: 'array', items: { type: 'object', additionalProperties: true } }),
    __metadata("design:type", Array)
], CommunityTemplateDetailDTO.prototype, "edges", void 0);
export class CommunityTemplateListResponseDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [CommunityTemplateRowDTO] }),
    __metadata("design:type", Array)
], CommunityTemplateListResponseDTO.prototype, "items", void 0);
__decorate([
    ApiPropertyOptional({ type: 'string', nullable: true }),
    __metadata("design:type", Object)
], CommunityTemplateListResponseDTO.prototype, "nextCursor", void 0);
/** Publisher's own view — sees all statuses + reviewNote (spec §4, §6). */
export class MyCommunityTemplateRowDTO {
    templateId;
    name;
    description;
    status;
    reviewStatus;
    pendingReviewStatus;
    reviewNote;
    attribution;
    installCount;
    reportCount;
    thumbsUpCount;
    createdAt;
    updatedAt;
}
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], MyCommunityTemplateRowDTO.prototype, "templateId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], MyCommunityTemplateRowDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], MyCommunityTemplateRowDTO.prototype, "description", void 0);
__decorate([
    ApiProperty({ enum: TemplateStatusENUM }),
    __metadata("design:type", String)
], MyCommunityTemplateRowDTO.prototype, "status", void 0);
__decorate([
    ApiProperty({ enum: TemplateReviewStatusENUM }),
    __metadata("design:type", String)
], MyCommunityTemplateRowDTO.prototype, "reviewStatus", void 0);
__decorate([
    ApiPropertyOptional({ enum: TemplateReviewStatusENUM }),
    __metadata("design:type", Object)
], MyCommunityTemplateRowDTO.prototype, "pendingReviewStatus", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], MyCommunityTemplateRowDTO.prototype, "reviewNote", void 0);
__decorate([
    ApiProperty({ enum: TemplateAttributionENUM }),
    __metadata("design:type", String)
], MyCommunityTemplateRowDTO.prototype, "attribution", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], MyCommunityTemplateRowDTO.prototype, "installCount", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], MyCommunityTemplateRowDTO.prototype, "reportCount", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], MyCommunityTemplateRowDTO.prototype, "thumbsUpCount", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], MyCommunityTemplateRowDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], MyCommunityTemplateRowDTO.prototype, "updatedAt", void 0);
export class ReportTemplateDTO {
    reason;
    note;
}
__decorate([
    ApiProperty({ enum: TemplateReportReasonENUM }),
    IsEnum(TemplateReportReasonENUM),
    __metadata("design:type", String)
], ReportTemplateDTO.prototype, "reason", void 0);
__decorate([
    ApiPropertyOptional({ maxLength: 2000 }),
    IsOptional(),
    IsString(),
    MaxLength(2000),
    __metadata("design:type", String)
], ReportTemplateDTO.prototype, "note", void 0);
export class RejectCommunityTemplateDTO {
    reason;
}
__decorate([
    ApiProperty({ minLength: 1, maxLength: 2000, description: 'Shown to the publisher.' }),
    IsString(),
    Length(1, 2000),
    __metadata("design:type", String)
], RejectCommunityTemplateDTO.prototype, "reason", void 0);
export class TemplateReportRowDTO {
    reportId;
    templateId;
    reportedByUserId;
    organizationId;
    reason;
    note;
    status;
    resolvedByUserId;
    createdAt;
}
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], TemplateReportRowDTO.prototype, "reportId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], TemplateReportRowDTO.prototype, "templateId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], TemplateReportRowDTO.prototype, "reportedByUserId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], TemplateReportRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ enum: TemplateReportReasonENUM }),
    __metadata("design:type", String)
], TemplateReportRowDTO.prototype, "reason", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], TemplateReportRowDTO.prototype, "note", void 0);
__decorate([
    ApiProperty({ enum: TemplateReportStatusENUM }),
    __metadata("design:type", String)
], TemplateReportRowDTO.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({ format: 'uuid' }),
    __metadata("design:type", Object)
], TemplateReportRowDTO.prototype, "resolvedByUserId", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], TemplateReportRowDTO.prototype, "createdAt", void 0);
/** Admin review queue row — the ONLY DTO that carries scanVerdict / publisher identity. */
export class AdminCommunityTemplateRowDTO {
    templateId;
    name;
    description;
    organizationId;
    organizationName;
    publishedByUserId;
    attribution;
    reviewStatus;
    pendingReviewStatus;
    scanVerdict;
    pendingScanVerdict;
    /**
     * SVC-SEC-242 — the staged name/description/icon/gradient/attribution of an
     * update awaiting review. Admin-only, and REQUIRED here: a moderator cannot
     * make an approve/reject call on text they cannot see, and since the update
     * path no longer publishes metadata ahead of the scan, the top-level `name`
     * and `description` on this row are the CURRENT LIVE ones, not the proposed
     * ones. Null when no update is staged.
     */
    pendingMetadata;
    reviewNote;
    installCount;
    reportCount;
    openReportOrgCount;
    createdAt;
    updatedAt;
}
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "templateId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], AdminCommunityTemplateRowDTO.prototype, "description", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "organizationName", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "publishedByUserId", void 0);
__decorate([
    ApiProperty({ enum: TemplateAttributionENUM }),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "attribution", void 0);
__decorate([
    ApiProperty({ enum: TemplateReviewStatusENUM }),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "reviewStatus", void 0);
__decorate([
    ApiPropertyOptional({ enum: TemplateReviewStatusENUM }),
    __metadata("design:type", Object)
], AdminCommunityTemplateRowDTO.prototype, "pendingReviewStatus", void 0);
__decorate([
    ApiPropertyOptional({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], AdminCommunityTemplateRowDTO.prototype, "scanVerdict", void 0);
__decorate([
    ApiPropertyOptional({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], AdminCommunityTemplateRowDTO.prototype, "pendingScanVerdict", void 0);
__decorate([
    ApiPropertyOptional({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], AdminCommunityTemplateRowDTO.prototype, "pendingMetadata", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], AdminCommunityTemplateRowDTO.prototype, "reviewNote", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], AdminCommunityTemplateRowDTO.prototype, "installCount", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], AdminCommunityTemplateRowDTO.prototype, "reportCount", void 0);
__decorate([
    ApiProperty({ type: 'integer' }),
    __metadata("design:type", Number)
], AdminCommunityTemplateRowDTO.prototype, "openReportOrgCount", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ type: 'string', format: 'date-time' }),
    __metadata("design:type", String)
], AdminCommunityTemplateRowDTO.prototype, "updatedAt", void 0);
