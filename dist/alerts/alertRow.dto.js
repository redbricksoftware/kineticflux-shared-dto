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
import { AlertKindENUM, AlertSeverityENUM, AlertSourceENUM, } from './alert.enum.js';
/**
 * Read-side projection of `Alert` for the dashboard widget and list endpoint.
 *
 * Timestamps come over the wire as ISO strings (not Date objects). `ageMs` is
 * a server-computed convenience for the UI ("seen 12m ago") so the client
 * doesn't have to re-parse + diff.
 */
export class AlertRowDTO {
    alertId;
    organizationId;
    kind;
    severity;
    title;
    body;
    source;
    sourceId;
    impact;
    ackedAt;
    ackedByUserId;
    resolvedAt;
    relatedAlertId;
    createdAt;
    ageMs;
}
__decorate([
    ApiProperty({ description: 'Alert id.', example: '8d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], AlertRowDTO.prototype, "alertId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization id.', example: '11111111-1111-1111-1111-111111111111', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], AlertRowDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ enum: AlertKindENUM, enumName: 'AlertKindENUM', description: 'Alert kind.', example: AlertKindENUM.RUN_FAILED }),
    __metadata("design:type", String)
], AlertRowDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({ enum: AlertSeverityENUM, enumName: 'AlertSeverityENUM', description: 'Severity.', example: AlertSeverityENUM.ERROR }),
    __metadata("design:type", String)
], AlertRowDTO.prototype, "severity", void 0);
__decorate([
    ApiProperty({ description: 'Short title.', example: 'Flow "Slack Welcome" failed', type: String }),
    __metadata("design:type", String)
], AlertRowDTO.prototype, "title", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Longer body; null when not provided by the producer.', example: null, type: String, nullable: true }),
    __metadata("design:type", Object)
], AlertRowDTO.prototype, "body", void 0);
__decorate([
    ApiProperty({ enum: AlertSourceENUM, enumName: 'AlertSourceENUM', description: 'Source kind.', example: AlertSourceENUM.FLOW }),
    __metadata("design:type", String)
], AlertRowDTO.prototype, "source", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Source identifier (typed by `source`).', example: '6f2c7e1a-7b1d-4e1d-9f2e-2a8b1c4d6e10', type: String, nullable: true }),
    __metadata("design:type", Object)
], AlertRowDTO.prototype, "sourceId", void 0);
__decorate([
    ApiProperty({ description: 'Producer payload.', example: { count: 3, runsAffected: 3, errorType: 'TIMEOUT' }, type: 'object', additionalProperties: true }),
    __metadata("design:type", Object)
], AlertRowDTO.prototype, "impact", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When acknowledged (ISO); null when unacked.', example: null, type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], AlertRowDTO.prototype, "ackedAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'User id that acked; null when unacked.', example: null, type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AlertRowDTO.prototype, "ackedByUserId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When the underlying incident was resolved (ISO).', example: null, type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], AlertRowDTO.prototype, "resolvedAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'For recovery alerts: id of the linked incident.', example: null, type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AlertRowDTO.prototype, "relatedAlertId", void 0);
__decorate([
    ApiProperty({ description: 'When the alert was first observed (ISO).', example: '2026-05-09T12:00:00.000Z', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], AlertRowDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ description: 'Server-computed milliseconds since `createdAt`.', example: 60000, type: Number }),
    __metadata("design:type", Number)
], AlertRowDTO.prototype, "ageMs", void 0);
export class AlertRowListDTO {
    items;
    nextCursor;
}
__decorate([
    ApiProperty({ type: [AlertRowDTO], description: 'Alert rows for the current page.' }),
    __metadata("design:type", Array)
], AlertRowListDTO.prototype, "items", void 0);
__decorate([
    ApiProperty({ type: String, nullable: true, description: 'Cursor for next page; null when no more results.' }),
    __metadata("design:type", Object)
], AlertRowListDTO.prototype, "nextCursor", void 0);
