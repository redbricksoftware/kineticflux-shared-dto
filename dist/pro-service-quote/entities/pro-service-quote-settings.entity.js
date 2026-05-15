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
exports.ProServiceQuoteSettings = void 0;
const typeorm_1 = require("typeorm");
const user_entity_1 = require("../../auth/user.entity");
let ProServiceQuoteSettings = class ProServiceQuoteSettings {
    id;
    defaultRateLowPerHour;
    defaultRateHighPerHour;
    webhookUrl;
    webhookSecretEncrypted;
    updatedByUserId;
    updatedBy;
    updatedAt;
};
exports.ProServiceQuoteSettings = ProServiceQuoteSettings;
__decorate([
    (0, typeorm_1.PrimaryColumn)({ type: 'text' }),
    __metadata("design:type", String)
], ProServiceQuoteSettings.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "defaultRateLowPerHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "defaultRateHighPerHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "webhookUrl", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "webhookSecretEncrypted", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "updatedByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { onDelete: 'SET NULL', nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'updatedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuoteSettings.prototype, "updatedBy", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProServiceQuoteSettings.prototype, "updatedAt", void 0);
exports.ProServiceQuoteSettings = ProServiceQuoteSettings = __decorate([
    (0, typeorm_1.Entity)({ name: 'pro_service_quote_settings' }),
    (0, typeorm_1.Check)(`"id" = 'singleton'`)
], ProServiceQuoteSettings);
