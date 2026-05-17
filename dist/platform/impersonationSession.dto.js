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
exports.ImpersonationHistoryListDTO = exports.ImpersonationHistoryRowDTO = exports.ImpersonationCurrentDTO = exports.ImpersonationOrgContextDTO = exports.ImpersonationActorContextDTO = exports.ImpersonationSessionDTO = exports.StartImpersonationBodyDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
class StartImpersonationBodyDTO {
    targetUserId;
    targetOrgId;
    reason;
}
exports.StartImpersonationBodyDTO = StartImpersonationBodyDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User to impersonate.', type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], StartImpersonationBodyDTO.prototype, "targetUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Organization context (target user must have an active membership in it).', type: String, format: 'uuid' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], StartImpersonationBodyDTO.prototype, "targetOrgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Reason for impersonating (10-500 chars).', type: String, minLength: 10, maxLength: 500 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Length)(10, 500),
    __metadata("design:type", String)
], StartImpersonationBodyDTO.prototype, "reason", void 0);
class ImpersonationSessionDTO {
    id;
    adminUserId;
    targetUserId;
    targetOrgId;
    reason;
    startedAt;
    expiresAt;
    lastActivityAt;
    endedAt;
    endReason;
}
exports.ImpersonationSessionDTO = ImpersonationSessionDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "adminUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "targetUserId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "targetOrgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "startedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "expiresAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], ImpersonationSessionDTO.prototype, "lastActivityAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], ImpersonationSessionDTO.prototype, "endedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], ImpersonationSessionDTO.prototype, "endReason", void 0);
class ImpersonationActorContextDTO {
    emailOrUserName;
    name;
}
exports.ImpersonationActorContextDTO = ImpersonationActorContextDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationActorContextDTO.prototype, "emailOrUserName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationActorContextDTO.prototype, "name", void 0);
class ImpersonationOrgContextDTO {
    name;
    externalOrgId;
}
exports.ImpersonationOrgContextDTO = ImpersonationOrgContextDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationOrgContextDTO.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], ImpersonationOrgContextDTO.prototype, "externalOrgId", void 0);
class ImpersonationCurrentDTO {
    session;
    targetUser;
    targetOrg;
}
exports.ImpersonationCurrentDTO = ImpersonationCurrentDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: ImpersonationSessionDTO }),
    __metadata("design:type", ImpersonationSessionDTO)
], ImpersonationCurrentDTO.prototype, "session", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ImpersonationActorContextDTO }),
    __metadata("design:type", ImpersonationActorContextDTO)
], ImpersonationCurrentDTO.prototype, "targetUser", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ImpersonationOrgContextDTO }),
    __metadata("design:type", ImpersonationOrgContextDTO)
], ImpersonationCurrentDTO.prototype, "targetOrg", void 0);
class ImpersonationHistoryRowDTO {
    session;
    admin;
    targetUser;
    targetOrg;
    elevationCount;
}
exports.ImpersonationHistoryRowDTO = ImpersonationHistoryRowDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: ImpersonationSessionDTO }),
    __metadata("design:type", ImpersonationSessionDTO)
], ImpersonationHistoryRowDTO.prototype, "session", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ImpersonationActorContextDTO }),
    __metadata("design:type", ImpersonationActorContextDTO)
], ImpersonationHistoryRowDTO.prototype, "admin", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ImpersonationActorContextDTO }),
    __metadata("design:type", ImpersonationActorContextDTO)
], ImpersonationHistoryRowDTO.prototype, "targetUser", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: ImpersonationOrgContextDTO }),
    __metadata("design:type", ImpersonationOrgContextDTO)
], ImpersonationHistoryRowDTO.prototype, "targetOrg", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: Number, description: 'Count of elevation rows for this session.' }),
    __metadata("design:type", Number)
], ImpersonationHistoryRowDTO.prototype, "elevationCount", void 0);
class ImpersonationHistoryListDTO {
    items;
    nextCursor;
}
exports.ImpersonationHistoryListDTO = ImpersonationHistoryListDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ImpersonationHistoryRowDTO] }),
    __metadata("design:type", Array)
], ImpersonationHistoryListDTO.prototype, "items", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], ImpersonationHistoryListDTO.prototype, "nextCursor", void 0);
