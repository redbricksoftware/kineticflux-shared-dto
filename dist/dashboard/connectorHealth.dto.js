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
exports.ConnectorHealthDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
/**
 * Connector-health donut payload — one count per health band plus a total.
 */
class ConnectorHealthDTO {
    healthy;
    degraded;
    error;
    paused;
    total;
}
exports.ConnectorHealthDTO = ConnectorHealthDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Connectors in the HEALTHY band.', example: 8, type: Number }),
    __metadata("design:type", Number)
], ConnectorHealthDTO.prototype, "healthy", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Connectors in the DEGRADED band.', example: 2, type: Number }),
    __metadata("design:type", Number)
], ConnectorHealthDTO.prototype, "degraded", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Connectors in the ERROR band.', example: 1, type: Number }),
    __metadata("design:type", Number)
], ConnectorHealthDTO.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Connectors in the PAUSED band.', example: 1, type: Number }),
    __metadata("design:type", Number)
], ConnectorHealthDTO.prototype, "paused", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Sum of all bands. Equals the donut center label.', example: 12, type: Number }),
    __metadata("design:type", Number)
], ConnectorHealthDTO.prototype, "total", void 0);
