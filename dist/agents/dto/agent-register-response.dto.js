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
export class AgentRegisterResponseDto {
    agentId;
    sessionToken;
    sseUrl;
    keyFingerprint;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], AgentRegisterResponseDto.prototype, "agentId", void 0);
__decorate([
    ApiProperty({ description: 'Plaintext session token — shown ONCE.' }),
    __metadata("design:type", String)
], AgentRegisterResponseDto.prototype, "sessionToken", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], AgentRegisterResponseDto.prototype, "sseUrl", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Fingerprint of the key that the agent sent along, if it did.', type: String }),
    __metadata("design:type", String)
], AgentRegisterResponseDto.prototype, "keyFingerprint", void 0);
