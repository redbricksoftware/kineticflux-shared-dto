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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, UpdateDateColumn } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { TemplateReportReasonENUM, TemplateReportStatusENUM } from '../shared/enums/templateReport.enum.js';
import { Template } from './template.entity.js';
/**
 * Append-only report filing against a LIVE community template; staff-resolvable.
 * Spec 2026-07-04-community-templates-design.md §3.
 */
let TemplateReport = class TemplateReport {
    reportId;
    templateId;
    template;
    reportedByUserId;
    /** Reporter's org (threshold counts distinct orgs). */
    organizationId;
    organization;
    reason;
    note;
    status;
    resolvedByUserId;
    createdAt;
    updatedAt;
};
__decorate([
    ApiProperty({ format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], TemplateReport.prototype, "reportId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], TemplateReport.prototype, "templateId", void 0);
__decorate([
    ManyToOne(() => Template, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'templateId', referencedColumnName: 'templateId' }),
    __metadata("design:type", Object)
], TemplateReport.prototype, "template", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], TemplateReport.prototype, "reportedByUserId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    Index(),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], TemplateReport.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], TemplateReport.prototype, "organization", void 0);
__decorate([
    ApiProperty({ enum: TemplateReportReasonENUM }),
    Column({ type: 'enum', enum: TemplateReportReasonENUM, enumName: 'template_report_reason_enum', nullable: false }),
    __metadata("design:type", String)
], TemplateReport.prototype, "reason", void 0);
__decorate([
    ApiPropertyOptional(),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], TemplateReport.prototype, "note", void 0);
__decorate([
    ApiProperty({ enum: TemplateReportStatusENUM, default: TemplateReportStatusENUM.OPEN }),
    Column({
        type: 'enum',
        enum: TemplateReportStatusENUM,
        enumName: 'template_report_status_enum',
        default: TemplateReportStatusENUM.OPEN,
        nullable: false,
    }),
    __metadata("design:type", String)
], TemplateReport.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({ format: 'uuid' }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], TemplateReport.prototype, "resolvedByUserId", void 0);
__decorate([
    ApiProperty(),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], TemplateReport.prototype, "createdAt", void 0);
__decorate([
    ApiProperty(),
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], TemplateReport.prototype, "updatedAt", void 0);
TemplateReport = __decorate([
    Entity('template_reports'),
    Index('uq_template_reports_open_per_user', ['templateId', 'reportedByUserId'], {
        unique: true,
        where: `"status" = 'OPEN'`,
    }),
    Index('ix_template_reports_template_status', ['templateId', 'status'])
], TemplateReport);
export { TemplateReport };
