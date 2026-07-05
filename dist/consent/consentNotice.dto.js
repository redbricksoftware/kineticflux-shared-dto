var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ArrayUnique, IsArray, IsBoolean, IsEnum, IsIn, IsInt, IsOptional, IsString, Length, Matches, Max, Min, } from 'class-validator';
import { ConsentAckModeENUM, ConsentFeatureKeyENUM, ConsentFrequencyENUM, ConsentGateTypeENUM, } from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';
const ORG_ROLES = [RoleENUM.VIEWER, RoleENUM.MEMBER, RoleENUM.OPERATOR, RoleENUM.ADMIN, RoleENUM.OWNER];
export class CreateConsentNoticeDTO {
    key;
    title;
    body;
    gateType;
    featureKey;
    ackMode;
    minAckRole;
    targetRoles;
    frequency;
    everyTimeTtlHours;
}
__decorate([
    ApiProperty({ description: 'Stable unique slug.', example: 'community-templates-disclaimer' }),
    IsString(),
    Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'key must be a kebab-case slug' }),
    Length(3, 128),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "key", void 0);
__decorate([
    ApiProperty({ maxLength: 255 }),
    IsString(),
    Length(1, 255),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "title", void 0);
__decorate([
    ApiProperty({ description: 'Markdown body.' }),
    IsString(),
    Length(1, 65536),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "body", void 0);
__decorate([
    ApiProperty({ enum: ConsentGateTypeENUM, enumName: 'ConsentGateTypeENUM' }),
    IsEnum(ConsentGateTypeENUM),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "gateType", void 0);
__decorate([
    ApiPropertyOptional({ enum: ConsentFeatureKeyENUM, enumName: 'ConsentFeatureKeyENUM' }),
    IsOptional(),
    IsEnum(ConsentFeatureKeyENUM),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "featureKey", void 0);
__decorate([
    ApiProperty({ enum: ConsentAckModeENUM, enumName: 'ConsentAckModeENUM' }),
    IsEnum(ConsentAckModeENUM),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "ackMode", void 0);
__decorate([
    ApiPropertyOptional({ description: 'ORG mode: minimum org role that may sign.', enum: RoleENUM }),
    IsOptional(),
    IsIn(ORG_ROLES),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "minAckRole", void 0);
__decorate([
    ApiProperty({ description: 'Org roles bound. Empty = all org roles.', enum: RoleENUM, isArray: true }),
    IsArray(),
    ArrayUnique(),
    IsIn(ORG_ROLES, { each: true }),
    __metadata("design:type", Array)
], CreateConsentNoticeDTO.prototype, "targetRoles", void 0);
__decorate([
    ApiProperty({ enum: ConsentFrequencyENUM, enumName: 'ConsentFrequencyENUM' }),
    IsEnum(ConsentFrequencyENUM),
    __metadata("design:type", String)
], CreateConsentNoticeDTO.prototype, "frequency", void 0);
__decorate([
    ApiPropertyOptional({ description: 'EVERY_TIME server-side max ack age (hours).', default: 24, minimum: 1, maximum: 8760 }),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(8760),
    __metadata("design:type", Number)
], CreateConsentNoticeDTO.prototype, "everyTimeTtlHours", void 0);
export class UpdateConsentNoticeDTO {
    title;
    body;
    gateType;
    featureKey;
    ackMode;
    minAckRole;
    targetRoles;
    frequency;
    everyTimeTtlHours;
}
__decorate([
    ApiPropertyOptional({ maxLength: 255 }),
    IsOptional(),
    IsString(),
    Length(1, 255),
    __metadata("design:type", String)
], UpdateConsentNoticeDTO.prototype, "title", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    Length(1, 65536),
    __metadata("design:type", String)
], UpdateConsentNoticeDTO.prototype, "body", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentGateTypeENUM }),
    IsOptional(),
    IsEnum(ConsentGateTypeENUM),
    __metadata("design:type", String)
], UpdateConsentNoticeDTO.prototype, "gateType", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentFeatureKeyENUM, nullable: true }),
    IsOptional(),
    IsEnum(ConsentFeatureKeyENUM),
    __metadata("design:type", Object)
], UpdateConsentNoticeDTO.prototype, "featureKey", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentAckModeENUM }),
    IsOptional(),
    IsEnum(ConsentAckModeENUM),
    __metadata("design:type", String)
], UpdateConsentNoticeDTO.prototype, "ackMode", void 0);
__decorate([
    ApiPropertyOptional({ enum: RoleENUM, nullable: true }),
    IsOptional(),
    IsIn(ORG_ROLES),
    __metadata("design:type", Object)
], UpdateConsentNoticeDTO.prototype, "minAckRole", void 0);
__decorate([
    ApiPropertyOptional({ enum: RoleENUM, isArray: true }),
    IsOptional(),
    IsArray(),
    ArrayUnique(),
    IsIn(ORG_ROLES, { each: true }),
    __metadata("design:type", Array)
], UpdateConsentNoticeDTO.prototype, "targetRoles", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentFrequencyENUM }),
    IsOptional(),
    IsEnum(ConsentFrequencyENUM),
    __metadata("design:type", String)
], UpdateConsentNoticeDTO.prototype, "frequency", void 0);
__decorate([
    ApiPropertyOptional({ minimum: 1, maximum: 8760 }),
    IsOptional(),
    IsInt(),
    Min(1),
    Max(8760),
    __metadata("design:type", Number)
], UpdateConsentNoticeDTO.prototype, "everyTimeTtlHours", void 0);
export class AcknowledgeConsentDTO {
    noticeVersion;
}
__decorate([
    ApiProperty({ description: 'Version being acknowledged; must equal the current notice version (409 on mismatch).' }),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], AcknowledgeConsentDTO.prototype, "noticeVersion", void 0);
/** Response shape for GET /organizations/:orgId/consent/pending. */
export class PendingConsentNoticeDTO {
    noticeId;
    key;
    title;
    body;
    version;
    gateType;
    featureKey;
    minAckRole;
    ackMode;
    frequency;
    canSign;
    satisfied;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], PendingConsentNoticeDTO.prototype, "noticeId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PendingConsentNoticeDTO.prototype, "key", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], PendingConsentNoticeDTO.prototype, "title", void 0);
__decorate([
    ApiProperty({ description: 'Markdown.' }),
    __metadata("design:type", String)
], PendingConsentNoticeDTO.prototype, "body", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], PendingConsentNoticeDTO.prototype, "version", void 0);
__decorate([
    ApiProperty({ enum: ConsentGateTypeENUM, enumName: 'ConsentGateTypeENUM' }),
    __metadata("design:type", String)
], PendingConsentNoticeDTO.prototype, "gateType", void 0);
__decorate([
    ApiPropertyOptional({ enum: ConsentFeatureKeyENUM, enumName: 'ConsentFeatureKeyENUM', nullable: true }),
    __metadata("design:type", Object)
], PendingConsentNoticeDTO.prototype, "featureKey", void 0);
__decorate([
    ApiPropertyOptional({ description: 'ORG mode: minimum org role that may sign. Null for PER_USER.', enum: RoleENUM, enumName: 'RoleENUM', nullable: true }),
    __metadata("design:type", Object)
], PendingConsentNoticeDTO.prototype, "minAckRole", void 0);
__decorate([
    ApiProperty({ enum: ConsentAckModeENUM, enumName: 'ConsentAckModeENUM' }),
    __metadata("design:type", String)
], PendingConsentNoticeDTO.prototype, "ackMode", void 0);
__decorate([
    ApiProperty({ enum: ConsentFrequencyENUM, enumName: 'ConsentFrequencyENUM' }),
    __metadata("design:type", String)
], PendingConsentNoticeDTO.prototype, "frequency", void 0);
__decorate([
    ApiProperty({ description: 'Whether THIS caller may sign (always true for PER_USER; role-dependent for ORG).' }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], PendingConsentNoticeDTO.prototype, "canSign", void 0);
__decorate([
    ApiProperty({
        description: 'True when the server-side gate is currently satisfied. EVERY_TIME feature notices are returned even when satisfied — the client re-prompts on every feature entry.',
    }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], PendingConsentNoticeDTO.prototype, "satisfied", void 0);
