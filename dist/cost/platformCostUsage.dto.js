"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PlatformCostUsageSnapshotDTO = exports.PlatformCostUsageOrgRowDTO = exports.PlatformCostUsageKpiDTO = exports.CrossOrgCostSummaryDTO = exports.CrossOrgCostRowDTO = void 0;
// shared-dto/src/cost/platformCostUsage.dto.ts
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
/**
 * token-svc → svc wire shape. One row per org with at least one usage_event
 * in the rolling 7d window. Cost numbers travel as pg-bigint strings.
 */
class CrossOrgCostRowDTO {
    orgId;
    spend24hCents;
    spend7dCents;
    eventCount24h;
    eventCount7d;
    lastEventAt;
}
exports.CrossOrgCostRowDTO = CrossOrgCostRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "orgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "spend24hCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "spend7dCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "eventCount24h", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "eventCount7d", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO timestamp of the latest event in window (non-null for token-svc rows).' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CrossOrgCostRowDTO.prototype, "lastEventAt", void 0);
/** token-svc envelope. */
class CrossOrgCostSummaryDTO {
    rows;
    asOf;
}
exports.CrossOrgCostSummaryDTO = CrossOrgCostSummaryDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [CrossOrgCostRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CrossOrgCostRowDTO),
    __metadata("design:type", Array)
], CrossOrgCostSummaryDTO.prototype, "rows", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Echoes the request asOf (defaulted to "now" when omitted).' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CrossOrgCostSummaryDTO.prototype, "asOf", void 0);
/** svc → web KPI region. */
class PlatformCostUsageKpiDTO {
    totalSpend24hCents;
    totalComputeMs24h;
    activeOrgs24h;
}
exports.PlatformCostUsageKpiDTO = PlatformCostUsageKpiDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageKpiDTO.prototype, "totalSpend24hCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageKpiDTO.prototype, "totalComputeMs24h", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], PlatformCostUsageKpiDTO.prototype, "activeOrgs24h", void 0);
/** svc → web per-org row. lastEventAt is null for compute-only orgs (no LLM events). */
class PlatformCostUsageOrgRowDTO {
    organizationId;
    organizationName;
    spend24hCents;
    spend7dCents;
    eventCount7d;
    computeMs24h;
    computeMs7d;
    lastEventAt;
}
exports.PlatformCostUsageOrgRowDTO = PlatformCostUsageOrgRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, description: 'null when org row missing in svc Organization.' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], PlatformCostUsageOrgRowDTO.prototype, "organizationName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "spend24hCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "spend7dCents", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "eventCount7d", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "computeMs24h", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'pg-bigint as string.' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageOrgRowDTO.prototype, "computeMs7d", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", Object)
], PlatformCostUsageOrgRowDTO.prototype, "lastEventAt", void 0);
/** svc → web envelope. */
class PlatformCostUsageSnapshotDTO {
    kpi;
    orgs;
    topSpenders;
    snapshotAt;
}
exports.PlatformCostUsageSnapshotDTO = PlatformCostUsageSnapshotDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: PlatformCostUsageKpiDTO }),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => PlatformCostUsageKpiDTO),
    __metadata("design:type", PlatformCostUsageKpiDTO)
], PlatformCostUsageSnapshotDTO.prototype, "kpi", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PlatformCostUsageOrgRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PlatformCostUsageOrgRowDTO),
    __metadata("design:type", Array)
], PlatformCostUsageSnapshotDTO.prototype, "orgs", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [PlatformCostUsageOrgRowDTO] }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => PlatformCostUsageOrgRowDTO),
    __metadata("design:type", Array)
], PlatformCostUsageSnapshotDTO.prototype, "topSpenders", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], PlatformCostUsageSnapshotDTO.prototype, "snapshotAt", void 0);
