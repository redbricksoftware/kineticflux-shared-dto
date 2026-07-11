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
import { IsArray, IsBoolean, IsEnum, IsOptional } from 'class-validator';
import { NotificationTypeENUM } from '../shared/enums/notificationType.enum.js';
/**
 * Read-side projection of `Notification` for the in-app notification
 * list/detail endpoints. Timestamps travel over the wire as ISO strings, not
 * `Date` objects.
 */
export class NotificationDTO {
    notificationId;
    organizationId;
    userId;
    type;
    title;
    body;
    data;
    readAt;
    createdAt;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], NotificationDTO.prototype, "notificationId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], NotificationDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], NotificationDTO.prototype, "userId", void 0);
__decorate([
    ApiProperty({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM' }),
    __metadata("design:type", String)
], NotificationDTO.prototype, "type", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], NotificationDTO.prototype, "title", void 0);
__decorate([
    ApiProperty({ type: String }),
    __metadata("design:type", String)
], NotificationDTO.prototype, "body", void 0);
__decorate([
    ApiProperty({ type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], NotificationDTO.prototype, "data", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], NotificationDTO.prototype, "readAt", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], NotificationDTO.prototype, "createdAt", void 0);
export class NotificationListDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [NotificationDTO], description: 'Notification rows for the current page.' }),
    __metadata("design:type", Array)
], NotificationListDTO.prototype, "items", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, description: 'Cursor for the next page; null when no more results.' }),
    __metadata("design:type", Object)
], NotificationListDTO.prototype, "nextCursor", void 0);
/**
 * Per-user notification delivery preferences. `disabledTypes` opts a user out
 * of specific `NotificationTypeENUM` kinds while leaving the rest enabled.
 */
export class NotificationPreferencesDTO {
    emailEnabled;
    webhookEnabled;
    disabledTypes;
}
__decorate([
    ApiProperty({ type: Boolean }),
    __metadata("design:type", Boolean)
], NotificationPreferencesDTO.prototype, "emailEnabled", void 0);
__decorate([
    ApiProperty({ type: Boolean }),
    __metadata("design:type", Boolean)
], NotificationPreferencesDTO.prototype, "webhookEnabled", void 0);
__decorate([
    ApiProperty({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM', isArray: true }),
    __metadata("design:type", Array)
], NotificationPreferencesDTO.prototype, "disabledTypes", void 0);
/** PATCH body for `NotificationPreferencesDTO` — a partial merge onto the existing (or default) row. */
export class UpdateNotificationPreferencesDTO {
    emailEnabled;
    webhookEnabled;
    disabledTypes;
}
__decorate([
    ApiPropertyOptional({ type: Boolean }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateNotificationPreferencesDTO.prototype, "emailEnabled", void 0);
__decorate([
    ApiPropertyOptional({ type: Boolean }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateNotificationPreferencesDTO.prototype, "webhookEnabled", void 0);
__decorate([
    ApiPropertyOptional({ enum: NotificationTypeENUM, enumName: 'NotificationTypeENUM', isArray: true }),
    IsOptional(),
    IsArray(),
    IsEnum(NotificationTypeENUM, { each: true }),
    __metadata("design:type", Array)
], UpdateNotificationPreferencesDTO.prototype, "disabledTypes", void 0);
