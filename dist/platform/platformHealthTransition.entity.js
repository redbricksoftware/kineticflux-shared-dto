var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
// shared-dto/src/platform/platformHealthTransition.entity.ts
import { ApiProperty } from '@nestjs/swagger';
import { Check, Column, CreateDateColumn, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
// N2: columns are camelCase to match the rest of the schema (this table was the
// lone snake_case outlier). CHECK predicates quote the camelCase identifiers.
let PlatformHealthTransition = class PlatformHealthTransition {
    id;
    entityId;
    fromStatus;
    toStatus;
    atTs;
    errorSummary;
    createdAt;
};
__decorate([
    ApiProperty({ description: 'Stable UUID for the transition row.', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'Health entity identifier (e.g., "postgres-primary").', type: String }),
    Column({ type: 'varchar', length: 64 }),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "entityId", void 0);
__decorate([
    ApiProperty({ description: 'Prior status.', enum: ['up', 'down', 'unknown'] }),
    Column({ type: 'varchar', length: 16 }),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "fromStatus", void 0);
__decorate([
    ApiProperty({ description: 'New status.', enum: ['up', 'down'] }),
    Column({ type: 'varchar', length: 16 }),
    __metadata("design:type", String)
], PlatformHealthTransition.prototype, "toStatus", void 0);
__decorate([
    ApiProperty({ description: 'When the transition occurred (UTC).', type: String, format: 'date-time' }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], PlatformHealthTransition.prototype, "atTs", void 0);
__decorate([
    ApiProperty({ description: 'Error summary (truncated 200 chars) — only set when toStatus=down.', type: String, nullable: true }),
    Column({ type: 'varchar', length: 200, nullable: true }),
    __metadata("design:type", Object)
], PlatformHealthTransition.prototype, "errorSummary", void 0);
__decorate([
    ApiProperty({ description: 'Row insertion timestamp.', type: String, format: 'date-time' }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], PlatformHealthTransition.prototype, "createdAt", void 0);
PlatformHealthTransition = __decorate([
    Entity('platform_health_transitions'),
    Index('idx_health_transition_at', ['atTs']),
    Index('idx_health_transition_entity_at', ['entityId', 'atTs']),
    Check(`"fromStatus" IN ('up','down','unknown')`),
    Check(`"toStatus" IN ('up','down')`)
], PlatformHealthTransition);
export { PlatformHealthTransition };
