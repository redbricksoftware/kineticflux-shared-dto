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
exports.ImpersonationSessionDetailDTO = exports.ImpersonationElevationDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
class ImpersonationElevationDTO {
    id;
    sessionId;
    requestedAt;
    method;
    route;
    routeParams;
    reason;
    outcome;
}
exports.ImpersonationElevationDTO = ImpersonationElevationDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationElevationDTO.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], ImpersonationElevationDTO.prototype, "sessionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], ImpersonationElevationDTO.prototype, "requestedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationElevationDTO.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationElevationDTO.prototype, "route", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ type: Object, nullable: true }),
    __metadata("design:type", Object)
], ImpersonationElevationDTO.prototype, "routeParams", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationElevationDTO.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String }),
    __metadata("design:type", String)
], ImpersonationElevationDTO.prototype, "outcome", void 0);
class ImpersonationSessionDetailDTO {
    session;
    elevations;
}
exports.ImpersonationSessionDetailDTO = ImpersonationSessionDetailDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ type: Object, description: 'See ImpersonationSessionDTO + joined context.' }),
    __metadata("design:type", Object)
], ImpersonationSessionDetailDTO.prototype, "session", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [ImpersonationElevationDTO] }),
    __metadata("design:type", Array)
], ImpersonationSessionDetailDTO.prototype, "elevations", void 0);
