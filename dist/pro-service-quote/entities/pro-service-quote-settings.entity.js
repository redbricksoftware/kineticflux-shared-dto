var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Check, Column, Entity, JoinColumn, ManyToOne, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { Exclude } from 'class-transformer';
import { ApiHideProperty } from '@nestjs/swagger';
import { User } from '../../auth/user.entity.js';
let ProServiceQuoteSettings = class ProServiceQuoteSettings {
    id;
    defaultRateLowPerHour;
    defaultRateHighPerHour;
    webhookUrl;
    // DTO-SEC-020: encrypted webhook signing secret. Hidden from serialization and
    // Swagger by default (matching Agent token-hash / User.hashedPassword) so a
    // ClassSerializerInterceptor or structured-log of this entity never emits the
    // ciphertext blob. The read path already projects to ProServiceQuoteSettingsRead
    // (hasWebhookSecret only); this backstops any direct-entity return.
    webhookSecretEncrypted;
    updatedByUserId;
    updatedBy;
    updatedAt;
};
__decorate([
    PrimaryColumn({ type: 'text' }),
    __metadata("design:type", String)
], ProServiceQuoteSettings.prototype, "id", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "defaultRateLowPerHour", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "defaultRateHighPerHour", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "webhookUrl", void 0);
__decorate([
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "webhookSecretEncrypted", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "updatedByUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'updatedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "updatedBy", void 0);
__decorate([
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProServiceQuoteSettings.prototype, "updatedAt", void 0);
ProServiceQuoteSettings = __decorate([
    Entity({ name: 'pro_service_quote_settings' }),
    Check(`"id" = 'singleton'`)
], ProServiceQuoteSettings);
export { ProServiceQuoteSettings };
