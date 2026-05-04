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
exports.RefreshTokenSession = void 0;
const typeorm_1 = require("typeorm");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const user_entity_1 = require("./user.entity");
let RefreshTokenSession = class RefreshTokenSession {
    refreshTokenSessionId;
    refreshTokenHash;
    platform;
    deviceInfo;
    lastUsed;
    expiresAt;
    user;
    userId;
    standardFields;
};
exports.RefreshTokenSession = RefreshTokenSession;
__decorate([
    (0, typeorm_1.PrimaryGeneratedColumn)('uuid'),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "refreshTokenSessionId", void 0);
__decorate([
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "refreshTokenHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: false, default: 'web' }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "platform", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 512, nullable: true }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "deviceInfo", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: false, default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], RefreshTokenSession.prototype, "lastUsed", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamp', nullable: false }),
    __metadata("design:type", Date)
], RefreshTokenSession.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], RefreshTokenSession.prototype, "user", void 0);
__decorate([
    (0, typeorm_1.RelationId)((thisEntity) => thisEntity.user),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "userId", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], RefreshTokenSession.prototype, "standardFields", void 0);
exports.RefreshTokenSession = RefreshTokenSession = __decorate([
    (0, typeorm_1.Entity)('refresh_token_sessions')
], RefreshTokenSession);
