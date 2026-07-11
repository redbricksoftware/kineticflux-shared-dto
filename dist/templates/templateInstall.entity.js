var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { Organization } from '../auth/organization.entity.js';
import { Template } from './template.entity.js';
/**
 * Per-org install ledger for COMMUNITY templates: one row per (template, org).
 * Row existence = "this org has installed this template at least once". The
 * unique index makes the counter increment idempotent per org — a template's
 * `installCount` therefore means "distinct orgs that have installed", not raw
 * instantiate events, which closes the client-supplied `basedOnTemplateId`
 * inflation vector (spec §5 counter; §12 hardening). No userId by design —
 * dedupe is per-org and spec §5 surfaces no per-user install tracking.
 */
let TemplateInstall = class TemplateInstall {
    installId;
    templateId;
    template;
    organizationId;
    organization;
    createdAt;
};
__decorate([
    ApiProperty({ format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], TemplateInstall.prototype, "installId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], TemplateInstall.prototype, "templateId", void 0);
__decorate([
    ManyToOne(() => Template, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'templateId', referencedColumnName: 'templateId' }),
    __metadata("design:type", Object)
], TemplateInstall.prototype, "template", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], TemplateInstall.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], TemplateInstall.prototype, "organization", void 0);
__decorate([
    ApiProperty(),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], TemplateInstall.prototype, "createdAt", void 0);
TemplateInstall = __decorate([
    Entity('template_installs'),
    Index('uq_template_installs_org', ['templateId', 'organizationId'], { unique: true })
], TemplateInstall);
export { TemplateInstall };
