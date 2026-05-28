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
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const user_entity_1 = require("./user.entity");
let RefreshTokenSession = class RefreshTokenSession {
    refreshTokenSessionId;
    // Indexed sha256(jti) digest — never serialized in responses. Replaces the
    // previous bcrypt(jti) column which forced refresh validation into an
    // O(N×bcrypt) loop over every session for the user (60s+ on a hot test DB).
    // sha256 is one-way + collision-free for the JTI's 122 bits of entropy, so
    // the security property is preserved: even with the DB dumped, the JTI
    // cannot be recovered to forge a refresh-token cookie.
    jtiSha256;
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
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this refresh-token session.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "refreshTokenSessionId", void 0);
__decorate([
    (0, swagger_1.ApiHideProperty)(),
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 64, nullable: false }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "jtiSha256", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Client platform identifier ("web", "ios", "android", etc.).',
        example: 'web',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: false, default: 'web' }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "platform", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Free-form device/user-agent description, capped at 512 chars.',
        example: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/124',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 512, nullable: true }),
    __metadata("design:type", String)
], RefreshTokenSession.prototype, "deviceInfo", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last time this session was used to refresh an access token.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: false, default: () => 'CURRENT_TIMESTAMP' }),
    __metadata("design:type", Date)
], RefreshTokenSession.prototype, "lastUsed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When this session expires and must re-authenticate.',
        example: '2026-06-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: false }),
    __metadata("design:type", Date)
], RefreshTokenSession.prototype, "expiresAt", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { nullable: false, onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'userId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], RefreshTokenSession.prototype, "user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'UUID of the user who owns this session.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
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
