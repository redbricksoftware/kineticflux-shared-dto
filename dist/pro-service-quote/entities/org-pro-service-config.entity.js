var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { Organization } from '../../auth/organization.entity.js';
let OrgProServiceConfig = class OrgProServiceConfig {
    organizationId;
    organization;
    rateLowPerHour;
    rateHighPerHour;
    updatedAt;
};
__decorate([
    PrimaryColumn({ type: 'uuid' }),
    __metadata("design:type", String)
], OrgProServiceConfig.prototype, "organizationId", void 0);
__decorate([
    OneToOne(() => Organization, { onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], OrgProServiceConfig.prototype, "organization", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], OrgProServiceConfig.prototype, "rateLowPerHour", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], OrgProServiceConfig.prototype, "rateHighPerHour", void 0);
__decorate([
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], OrgProServiceConfig.prototype, "updatedAt", void 0);
OrgProServiceConfig = __decorate([
    Entity({ name: 'org_pro_service_configs' })
], OrgProServiceConfig);
export { OrgProServiceConfig };
