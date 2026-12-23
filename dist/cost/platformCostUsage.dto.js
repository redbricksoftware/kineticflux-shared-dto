var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
// shared-dto/src/cost/platformCostUsage.dto.ts
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsInt, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
/**
 * token-svc → svc wire shape. One row per org with at least one usage_event
 * in the rolling 7d window. Cost numbers travel as pg-bigint strings.
 */
export class CrossOrgCostRowDTO {
    orgId;
    spend24hCents;
    spend7dCents;
    eventCount24h;
    eventCount7d;
    unknownCostEventCount24h;
    unknownCostEventCount7d;
    lastEventAt;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "orgId", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "spend24hCents", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "spend7dCents", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "eventCount24h", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "eventCount7d", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events of the last 24 hours with an unknown cost, which the spend leaves out. pg-bigint as string.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "unknownCostEventCount24h", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events of the last 7 days with an unknown cost, which the spend leaves out. pg-bigint as string.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "unknownCostEventCount7d", void 0);
__decorate([
    ApiPropertyOptional({ description: 'ISO timestamp of the latest event in window; null when the org has no events in window.', type: String, nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CrossOrgCostRowDTO.prototype, "lastEventAt", void 0);
/** token-svc envelope. */
export class CrossOrgCostSummaryDTO {
    items;
    /**
     * Opaque base64url cursor for the next page; null when this is the last page.
     * The cross-org cost summary is backed by usage_rollups and returns at most
     * `limit` (default 100) rows per call — paginate with nextCursor.
     */
    nextCursor;
    asOf;
}
__decorate([
    ApiProperty({ type: [CrossOrgCostRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => CrossOrgCostRowDTO),
    __metadata("design:type", Array)
], CrossOrgCostSummaryDTO.prototype, "items", void 0);
__decorate([
    ApiPropertyOptional({ nullable: true, type: String }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], CrossOrgCostSummaryDTO.prototype, "nextCursor", void 0);
__decorate([
    ApiProperty({ description: 'Echoes the request asOf (defaulted to "now" when omitted).' }),
    IsString(),
    __metadata("design:type", String)
], CrossOrgCostSummaryDTO.prototype, "asOf", void 0);
/** svc → web KPI region. */
export class PlatformCostUsageKpiDTO {
    totalSpend24hCents;
    totalComputeMs24h;
    activeOrgs24h;
}
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageKpiDTO.prototype, "totalSpend24hCents", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageKpiDTO.prototype, "totalComputeMs24h", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    __metadata("design:type", Number)
], PlatformCostUsageKpiDTO.prototype, "activeOrgs24h", void 0);
/** svc → web per-org row. lastEventAt is null for compute-only orgs (no LLM events). */
export class PlatformCostUsageOrgRowDTO {
    organizationId;
    organizationName;
    spend24hCents;
    spend7dCents;
    eventCount7d;
    unknownCostEventCount24h;
    unknownCostEventCount7d;
    computeMs24h;
    computeMs7d;
    lastEventAt;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ nullable: true, description: 'null when org row missing in svc Organization.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], PlatformCostUsageOrgRowDTO.prototype, "organizationName", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "spend24hCents", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "spend7dCents", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "eventCount7d", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events of the last 24 hours with an unknown cost, which the spend leaves out. pg-bigint as string.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "unknownCostEventCount24h", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Events of the last 7 days with an unknown cost, which the spend leaves out. pg-bigint as string.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "unknownCostEventCount7d", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "computeMs24h", void 0);
__decorate([
    ApiProperty({ description: 'pg-bigint as string.' }),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "computeMs7d", void 0);
__decorate([
    ApiProperty({ nullable: true }),
    IsOptional(),
    IsString(),
    __metadata("design:type", Object)
], PlatformCostUsageOrgRowDTO.prototype, "lastEventAt", void 0);
/** svc → web envelope. */
export class PlatformCostUsageSnapshotDTO {
    kpi;
    orgs;
    topSpenders;
    snapshotAt;
}
__decorate([
    ApiProperty({ type: PlatformCostUsageKpiDTO }),
    ValidateNested(),
    Type(() => PlatformCostUsageKpiDTO),
    __metadata("design:type", PlatformCostUsageKpiDTO)
], PlatformCostUsageSnapshotDTO.prototype, "kpi", void 0);
__decorate([
    ApiProperty({ type: [PlatformCostUsageOrgRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => PlatformCostUsageOrgRowDTO),
    __metadata("design:type", Array)
], PlatformCostUsageSnapshotDTO.prototype, "orgs", void 0);
__decorate([
    ApiProperty({ type: [PlatformCostUsageOrgRowDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => PlatformCostUsageOrgRowDTO),
    __metadata("design:type", Array)
], PlatformCostUsageSnapshotDTO.prototype, "topSpenders", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], PlatformCostUsageSnapshotDTO.prototype, "snapshotAt", void 0);
