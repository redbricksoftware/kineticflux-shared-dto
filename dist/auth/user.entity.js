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
exports.User = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const roleMembership_entity_1 = require("./roleMembership.entity");
const standardField_entity_1 = require("../shared/models/standardField.entity");
let User = class User {
    userId;
    emailOrUserName;
    name;
    // Sensitive — never serialized in responses.
    hashedPassword;
    verificationCode;
    verificationCodeExpiry;
    userVerified;
    googleUserId;
    appleUserId;
    facebookUserId;
    tokenVersion;
    // Sensitive — never serialized in responses.
    passwordResetCodeHash;
    passwordResetCodeExpiresAt;
    preferredLanguage;
    preferredTheme;
    notificationPreferences;
    isAccountActive;
    roleMemberships;
    standardFields;
};
exports.User = User;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this user.',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], User.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Email address used as the login identifier.',
        example: 'jane@acme.com',
        type: String,
        format: 'email',
    }),
    (0, typeorm_1.Index)(),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], User.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name.',
        example: 'Jane Doe',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], User.prototype, "name", void 0);
__decorate([
    (0, class_transformer_1.Exclude)(),
    (0, swagger_1.ApiHideProperty)(),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "hashedPassword", void 0);
__decorate([
    (0, class_transformer_1.Exclude)(),
    (0, swagger_1.ApiHideProperty)(),
    (0, typeorm_1.Column)({ nullable: false }),
    (0, typeorm_1.Generated)('uuid'),
    __metadata("design:type", String)
], User.prototype, "verificationCode", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Expiry timestamp for the verification code.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Date)
], User.prototype, "verificationCodeExpiry", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the user has verified their email.',
        example: true,
        type: Boolean,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false, default: false }),
    __metadata("design:type", Boolean)
], User.prototype, "userVerified", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Linked Google account subject ID.',
        example: '110248495614130842360',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "googleUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Linked Apple ID subject.',
        example: '001234.abcdef1234567890.0123',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "appleUserId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Linked Facebook account subject ID.',
        example: '10218409123456789',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: true }),
    __metadata("design:type", String)
], User.prototype, "facebookUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Bumped on logout-everywhere or password change. Tokens with an older version are rejected.',
        example: 0,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'int', nullable: false, default: 0 }),
    __metadata("design:type", Number)
], User.prototype, "tokenVersion", void 0);
__decorate([
    (0, class_transformer_1.Exclude)(),
    (0, swagger_1.ApiHideProperty)(),
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], User.prototype, "passwordResetCodeHash", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Expiry timestamp for the password reset code.',
        example: '2026-05-09T12:34:56.789Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], User.prototype, "passwordResetCodeExpiresAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred UI language code.',
        example: 'en',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 5, nullable: true }),
    __metadata("design:type", String)
], User.prototype, "preferredLanguage", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Preferred UI theme.',
        example: 'light',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 16, nullable: true }),
    __metadata("design:type", String)
], User.prototype, "preferredTheme", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Free-form notification preferences (jsonb).',
        type: 'object',
        additionalProperties: true,
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], User.prototype, "notificationPreferences", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the account can log in.',
        example: true,
        type: Boolean,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], User.prototype, "isAccountActive", void 0);
__decorate([
    (0, typeorm_1.OneToMany)(() => roleMembership_entity_1.RoleMembership, (entity) => entity.user),
    __metadata("design:type", Array)
], User.prototype, "roleMemberships", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], User.prototype, "standardFields", void 0);
exports.User = User = __decorate([
    (0, typeorm_1.Entity)('users')
], User);
