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
import { IsInt, IsString, Matches, Max, Min } from 'class-validator';
import { AGENT_KEY_PATTERN, AGENT_NONCE_PATTERN, AGENT_SIGNATURE_PATTERN } from '../agentSecrets.js';
const INT4_MAX = 2_147_483_647;
/** `POST /agent/runs/:flowRunId/secrets`. It names no secrets: svc works out which ones the run needs. */
export class AgentProofDto {
    attempt;
    nonce;
    replyKey;
    signature;
}
__decorate([
    ApiProperty({ description: 'The attempt of the run that the agent claimed.', type: Number, example: 1, minimum: 1 }),
    IsInt(),
    Min(1),
    Max(INT4_MAX),
    __metadata("design:type", Number)
], AgentProofDto.prototype, "attempt", void 0);
__decorate([
    ApiProperty({ description: 'Never used before. 16 bytes, base64url.', type: String, example: 'AAECAwQFBgcICQoLDA0ODw' }),
    IsString(),
    Matches(AGENT_NONCE_PATTERN),
    __metadata("design:type", String)
], AgentProofDto.prototype, "nonce", void 0);
__decorate([
    ApiProperty({ description: 'Public half of the X25519 key made for this one reply. 32 bytes, base64url.', type: String, example: 'A'.repeat(43) }),
    IsString(),
    Matches(AGENT_KEY_PATTERN),
    __metadata("design:type", String)
], AgentProofDto.prototype, "replyKey", void 0);
__decorate([
    ApiProperty({ description: 'Ed25519 signature of `agentSigningText` with the key of the agent. 64 bytes, base64url.', type: String, example: 'A'.repeat(86) }),
    IsString(),
    Matches(AGENT_SIGNATURE_PATTERN),
    __metadata("design:type", String)
], AgentProofDto.prototype, "signature", void 0);
/** An encrypted reply. Opened with the one-time key, it is the JSON of an {@link AgentSecretsReply} or of the credentials of a connection. */
export class AgentSealedReplyDto {
    enc;
    ciphertext;
}
__decorate([
    ApiProperty({ description: 'The key that was made for sending this reply, base64url.', type: String }),
    __metadata("design:type", String)
], AgentSealedReplyDto.prototype, "enc", void 0);
__decorate([
    ApiProperty({ description: 'The encrypted JSON, base64url.', type: String }),
    __metadata("design:type", String)
], AgentSealedReplyDto.prototype, "ciphertext", void 0);
/** `POST /agent/enrol`, with the session token of the agent. */
export class AgentEnrolRequestDto {
    enrolmentCode;
    publicKey;
    signature;
}
__decorate([
    ApiProperty({ description: 'One-time code that an administrator made for this agent.', type: String, example: 'a'.repeat(64) }),
    IsString(),
    Matches(/^[0-9a-f]{64}$/),
    __metadata("design:type", String)
], AgentEnrolRequestDto.prototype, "enrolmentCode", void 0);
__decorate([
    ApiProperty({ description: 'Public half of the Ed25519 key of the agent. 32 bytes, base64url.', type: String, example: 'A'.repeat(43) }),
    IsString(),
    Matches(AGENT_KEY_PATTERN),
    __metadata("design:type", String)
], AgentEnrolRequestDto.prototype, "publicKey", void 0);
__decorate([
    ApiProperty({ description: 'Signature of `agentEnrolmentText` with that key, base64url.', type: String, example: 'A'.repeat(86) }),
    IsString(),
    Matches(AGENT_SIGNATURE_PATTERN),
    __metadata("design:type", String)
], AgentEnrolRequestDto.prototype, "signature", void 0);
export class AgentEnrolResponseDto {
    keyFingerprint;
}
__decorate([
    ApiProperty({ description: 'Fingerprint of the key that svc has now. The agent shows its own; both must be the same.', type: String, example: 'SHA256:47DEQpj8HBSa+/TImW+5JCeuQeRkm5NMpJWZG3hSuFU' }),
    __metadata("design:type", String)
], AgentEnrolResponseDto.prototype, "keyFingerprint", void 0);
export class AgentEnrolmentCodeResponseDto {
    agentId;
    enrolmentCode;
    enrolmentCodeExpiresAt;
    cliCommand;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], AgentEnrolmentCodeResponseDto.prototype, "agentId", void 0);
__decorate([
    ApiProperty({ description: 'Shown once. Valid for one use.', type: String }),
    __metadata("design:type", String)
], AgentEnrolmentCodeResponseDto.prototype, "enrolmentCode", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", Date)
], AgentEnrolmentCodeResponseDto.prototype, "enrolmentCodeExpiresAt", void 0);
__decorate([
    ApiProperty({ description: 'What to run on the machine of the agent. Asks for the code, does not contain it.', type: String }),
    __metadata("design:type", String)
], AgentEnrolmentCodeResponseDto.prototype, "cliCommand", void 0);
/** One secret that an agent has received, for the list of what to change after a revoke. */
export class AgentDeliveredSecretDto {
    secretRefId;
    name;
    firstDeliveredAt;
    lastDeliveredAt;
    deliveries;
    lastFlowRunId;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], AgentDeliveredSecretDto.prototype, "secretRefId", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Null when the secret does not exist any more.', type: String, nullable: true }),
    __metadata("design:type", Object)
], AgentDeliveredSecretDto.prototype, "name", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", Date)
], AgentDeliveredSecretDto.prototype, "firstDeliveredAt", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", Date)
], AgentDeliveredSecretDto.prototype, "lastDeliveredAt", void 0);
__decorate([
    ApiProperty({ type: Number, example: 12 }),
    __metadata("design:type", Number)
], AgentDeliveredSecretDto.prototype, "deliveries", void 0);
__decorate([
    ApiPropertyOptional({ description: 'The run of the last delivery.', type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AgentDeliveredSecretDto.prototype, "lastFlowRunId", void 0);
