var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, PrimaryColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
let PlatformSetting = class PlatformSetting {
    key;
    value;
    description;
    updatedAt;
    updatedBy;
};
__decorate([
    ApiProperty({
        description: 'Setting key — unique slug identifying the platform setting, e.g. "maintenance_mode".',
        example: 'maintenance_mode',
        type: String,
    }),
    PrimaryColumn({ type: 'varchar', length: 128 }),
    __metadata("design:type", String)
], PlatformSetting.prototype, "key", void 0);
__decorate([
    ApiProperty({
        description: 'Setting value stored as text. Interpretation is key-specific.',
        example: 'false',
        type: String,
    }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], PlatformSetting.prototype, "value", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Human-readable description of the setting purpose; null when not provided.',
        example: 'Enables maintenance-mode banner on all UI pages.',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], PlatformSetting.prototype, "description", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp of the most recent update to this setting.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], PlatformSetting.prototype, "updatedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User id of the admin who last updated this setting; null for system/seed writes.',
        example: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], PlatformSetting.prototype, "updatedBy", void 0);
PlatformSetting = __decorate([
    Entity('platform_settings')
], PlatformSetting);
export { PlatformSetting };
