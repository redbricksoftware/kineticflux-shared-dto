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
exports.OrgProServiceConfig = void 0;
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../../auth/organization.entity");
let OrgProServiceConfig = class OrgProServiceConfig {
    organizationId;
    organization;
    rateLowPerHour;
    rateHighPerHour;
    updatedAt;
};
exports.OrgProServiceConfig = OrgProServiceConfig;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ type: 'uuid' }),
    __metadata("design:type", String)
], OrgProServiceConfig.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.OneToOne)(() => organization_entity_1.Organization, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", organization_entity_1.Organization)
], OrgProServiceConfig.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], OrgProServiceConfig.prototype, "rateLowPerHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], OrgProServiceConfig.prototype, "rateHighPerHour", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OrgProServiceConfig.prototype, "updatedAt", void 0);
exports.OrgProServiceConfig = OrgProServiceConfig = __decorate([
    (0, typeorm_1.Entity)({ name: 'org_pro_service_configs' })
], OrgProServiceConfig);
