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
import { AgentStatusENUM } from '../../shared/enums/agent-status.enum.js';
export class AgentResponseDto {
    agentId;
    organizationId;
    name;
    description;
    status;
    lastConnectedAt;
    lastConnectedFromIp;
    lastDisconnectedAt;
    runsMaxConcurrent;
    egressIpAllowlist;
    keyFingerprint;
    keyEnrolledAt;
    createdDate;
    updatedDate;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], AgentResponseDto.prototype, "agentId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], AgentResponseDto.prototype, "organizationId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], AgentResponseDto.prototype, "name", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], AgentResponseDto.prototype, "description", void 0);
__decorate([
    ApiProperty({ enum: AgentStatusENUM }),
    __metadata("design:type", String)
], AgentResponseDto.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], AgentResponseDto.prototype, "lastConnectedAt", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], AgentResponseDto.prototype, "lastConnectedFromIp", void 0);
__decorate([
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], AgentResponseDto.prototype, "lastDisconnectedAt", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], AgentResponseDto.prototype, "runsMaxConcurrent", void 0);
__decorate([
    ApiPropertyOptional({ type: [String] }),
    __metadata("design:type", Object)
], AgentResponseDto.prototype, "egressIpAllowlist", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Fingerprint of the key of the agent. Null: it has none, so it gets no saved secrets.', type: String, nullable: true }),
    __metadata("design:type", Object)
], AgentResponseDto.prototype, "keyFingerprint", void 0);
__decorate([
    ApiPropertyOptional({ type: Date, nullable: true }),
    __metadata("design:type", Object)
], AgentResponseDto.prototype, "keyEnrolledAt", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Date)
], AgentResponseDto.prototype, "createdDate", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Date)
], AgentResponseDto.prototype, "updatedDate", void 0);
