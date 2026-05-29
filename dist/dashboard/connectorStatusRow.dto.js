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
import { ConnectorHealthStatusENUM } from '../shared/enums/connectorHealthStatus.enum.js';
/**
 * Per-vendor row for the connector-status table.
 */
export class ConnectorStatusRowDTO {
    vendor;
    displayName;
    status;
    errorRatePct;
    p50LatencyMs;
    totalRuns;
}
__decorate([
    ApiProperty({ description: "Vendor slug. Lowercase; matches ComponentManifestDTO.vendor (e.g. 'slack', 'adp', 'stripe').", example: 'slack', type: String }),
    __metadata("design:type", String)
], ConnectorStatusRowDTO.prototype, "vendor", void 0);
__decorate([
    ApiProperty({ description: 'User-facing label, derived from vendor catalog or vendor itself when no catalog entry.', example: 'Slack', type: String }),
    __metadata("design:type", String)
], ConnectorStatusRowDTO.prototype, "displayName", void 0);
__decorate([
    ApiProperty({ description: 'Health band over the window.', enum: ConnectorHealthStatusENUM, enumName: 'ConnectorHealthStatusENUM', example: ConnectorHealthStatusENUM.HEALTHY }),
    __metadata("design:type", String)
], ConnectorStatusRowDTO.prototype, "status", void 0);
__decorate([
    ApiProperty({ description: 'Failed/timed-out vertices as a percentage of total terminal vertices for this vendor (0-100).', example: 0.42, type: Number }),
    __metadata("design:type", Number)
], ConnectorStatusRowDTO.prototype, "errorRatePct", void 0);
__decorate([
    ApiPropertyOptional({ description: 'p50 vertex execution latency in milliseconds; null when no terminal vertices in window.', example: 187, type: Number, nullable: true }),
    __metadata("design:type", Object)
], ConnectorStatusRowDTO.prototype, "p50LatencyMs", void 0);
__decorate([
    ApiProperty({ description: 'Total vertex executions for this vendor in the window.', example: 1234, type: Number }),
    __metadata("design:type", Number)
], ConnectorStatusRowDTO.prototype, "totalRuns", void 0);
