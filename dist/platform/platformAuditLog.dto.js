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
export class PlatformAuditLogDTO {
    id;
    createdAt;
    actorUserId;
    actorRole;
    action;
    targetOrgId;
    targetResourceType;
    targetResourceId;
    metadata;
    impersonationSessionId;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformAuditLogDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], PlatformAuditLogDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PlatformAuditLogDTO.prototype, "actorUserId", void 0);
__decorate([
    ApiProperty({ enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'ORG_ADMIN'] }),
    __metadata("design:type", String)
], PlatformAuditLogDTO.prototype, "actorRole", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], PlatformAuditLogDTO.prototype, "action", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLogDTO.prototype, "targetOrgId", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLogDTO.prototype, "targetResourceType", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLogDTO.prototype, "targetResourceId", void 0);
__decorate([
    ApiProperty({ type: 'object', additionalProperties: true, nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLogDTO.prototype, "metadata", void 0);
__decorate([
    ApiProperty({ description: 'Linked impersonation session, if any.', type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformAuditLogDTO.prototype, "impersonationSessionId", void 0);
export class PlatformAuditLogListDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [PlatformAuditLogDTO] }),
    __metadata("design:type", Array)
], PlatformAuditLogListDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, description: 'Cursor for next page; null when no more results.' }),
    __metadata("design:type", Object)
], PlatformAuditLogListDTO.prototype, "nextCursor", void 0);
