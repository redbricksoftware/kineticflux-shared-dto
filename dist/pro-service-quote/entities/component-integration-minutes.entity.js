var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { User } from '../../auth/user.entity.js';
let ComponentIntegrationMinutes = class ComponentIntegrationMinutes {
    componentName;
    minutesLow;
    minutesHigh;
    updatedByUserId;
    updatedBy;
    updatedAt;
};
__decorate([
    PrimaryColumn({ type: 'text' }),
    __metadata("design:type", String)
], ComponentIntegrationMinutes.prototype, "componentName", void 0);
__decorate([
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ComponentIntegrationMinutes.prototype, "minutesLow", void 0);
__decorate([
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ComponentIntegrationMinutes.prototype, "minutesHigh", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ComponentIntegrationMinutes.prototype, "updatedByUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'updatedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ComponentIntegrationMinutes.prototype, "updatedBy", void 0);
__decorate([
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ComponentIntegrationMinutes.prototype, "updatedAt", void 0);
ComponentIntegrationMinutes = __decorate([
    Entity({ name: 'component_integration_minutes' })
], ComponentIntegrationMinutes);
export { ComponentIntegrationMinutes };
