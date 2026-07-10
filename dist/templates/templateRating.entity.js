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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { Template } from './template.entity.js';
/**
 * Thumbs-up rating: row existence = 👍, delete = retract (v1; spec §3).
 * No organizationId by design — ratings are per-user, cross-org.
 */
let TemplateRating = class TemplateRating {
    ratingId;
    templateId;
    template;
    userId;
    createdAt;
};
__decorate([
    ApiProperty({ format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], TemplateRating.prototype, "ratingId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], TemplateRating.prototype, "templateId", void 0);
__decorate([
    ManyToOne(() => Template, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'templateId', referencedColumnName: 'templateId' }),
    __metadata("design:type", Object)
], TemplateRating.prototype, "template", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], TemplateRating.prototype, "userId", void 0);
__decorate([
    ApiProperty(),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], TemplateRating.prototype, "createdAt", void 0);
TemplateRating = __decorate([
    Entity('template_ratings'),
    Index('uq_template_ratings_user', ['templateId', 'userId'], { unique: true })
], TemplateRating);
export { TemplateRating };
