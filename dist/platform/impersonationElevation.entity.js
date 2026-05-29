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
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
let ImpersonationElevation = class ImpersonationElevation {
    id;
    sessionId;
    requestedAt;
    method;
    route;
    routeParams;
    reason;
    outcome;
};
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ImpersonationElevation.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'FK to impersonation_sessions.id.', type: String, format: 'uuid' }),
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationElevation.prototype, "sessionId", void 0);
__decorate([
    ApiProperty({ description: 'When the elevation was requested (pre-handler).', type: String, format: 'date-time' }),
    Column({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ImpersonationElevation.prototype, "requestedAt", void 0);
__decorate([
    ApiProperty({ description: 'HTTP method of the elevated request.', type: String }),
    Column({ type: 'varchar', length: 8 }),
    __metadata("design:type", String)
], ImpersonationElevation.prototype, "method", void 0);
__decorate([
    ApiProperty({ description: 'Canonicalized route template (e.g. /organizations/:orgId/flows/:flowId).', type: String }),
    Column({ type: 'varchar', length: 256 }),
    __metadata("design:type", String)
], ImpersonationElevation.prototype, "route", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Resolved route params for the request.', type: Object, nullable: true }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ImpersonationElevation.prototype, "routeParams", void 0);
__decorate([
    ApiProperty({ description: 'Reason captured for this specific write.', type: String }),
    Column({ type: 'text' }),
    __metadata("design:type", String)
], ImpersonationElevation.prototype, "reason", void 0);
__decorate([
    ApiProperty({ description: "Outcome: 'allowed' (handler reached) or 'denied' (validation failed before handler).", type: String }),
    Column({ type: 'varchar', length: 16 }),
    __metadata("design:type", String)
], ImpersonationElevation.prototype, "outcome", void 0);
ImpersonationElevation = __decorate([
    Entity('impersonation_elevations'),
    Index('idx_imp_elev_session_requested', ['sessionId', 'requestedAt'])
], ImpersonationElevation);
export { ImpersonationElevation };
