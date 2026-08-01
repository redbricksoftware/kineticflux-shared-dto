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
import { IsDateString, IsNumberString, IsObject, IsOptional, IsString, IsUUID, MaxLength } from 'class-validator';
/**
 * Admin-scoped flow-compute time-debit POST — the wire contract for
 * `POST /v1/admin/flow-compute` on token-svc, called by svc when a flow run
 * reaches a terminal state.
 *
 * Mirrors PostAdminUsageDTO's shape conventions: admin auth carries no implicit
 * org, so `orgId` travels in the BODY; bigint-domain quantities travel as
 * `@IsNumberString` strings (`no_symbols: true` rejects a leading `-`, which is
 * how "duration must be >= 0" is enforced without a second decorator).
 *
 * Idempotency is keyed on (orgId, idempotencyKey) by token-svc's partial unique
 * index; svc passes the flowRunId so a replayed terminal event — or the sweep
 * racing the live listener — is a no-op rather than a double charge.
 */
export class PostAdminFlowComputeDTO {
    orgId;
    flowRunId;
    durationMs;
    occurredAt;
    idempotencyKey;
    metadata;
}
__decorate([
    ApiProperty({ description: 'Target organization id; required because admin auth has no implicit org.', type: String, format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], PostAdminFlowComputeDTO.prototype, "orgId", void 0);
__decorate([
    ApiProperty({ description: 'The flow run being charged.', type: String, format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], PostAdminFlowComputeDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty({ description: 'Billable wall-clock run duration in integer milliseconds (BIGINT-safe string, non-negative).', type: String, example: '900000' }),
    IsNumberString({ no_symbols: true }),
    MaxLength(18),
    __metadata("design:type", String)
], PostAdminFlowComputeDTO.prototype, "durationMs", void 0);
__decorate([
    ApiProperty({ description: 'When the run reached its terminal state (ISO 8601).', type: String, format: 'date-time', example: '2026-08-01T00:00:00.000Z' }),
    IsDateString(),
    __metadata("design:type", String)
], PostAdminFlowComputeDTO.prototype, "occurredAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Caller-supplied idempotency key; svc passes the flowRunId.', type: String, maxLength: 200 }),
    IsOptional(),
    IsString(),
    MaxLength(200),
    __metadata("design:type", String)
], PostAdminFlowComputeDTO.prototype, "idempotencyKey", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Free-form metadata; persisted verbatim.', type: 'object', additionalProperties: true }),
    IsOptional(),
    IsObject(),
    __metadata("design:type", Object)
], PostAdminFlowComputeDTO.prototype, "metadata", void 0);
/** Response of `POST /v1/admin/flow-compute`. */
export class FlowComputeEventDTO {
    id;
    creditsChargedMicro;
    replayed;
}
__decorate([
    ApiProperty({ description: 'Flow-compute event id.', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowComputeEventDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({ description: 'Credits charged in micro-credits (1 credit = 1_000_000); BIGINT-safe string.', type: String, example: '1000000' }),
    __metadata("design:type", String)
], FlowComputeEventDTO.prototype, "creditsChargedMicro", void 0);
__decorate([
    ApiProperty({
        description: 'True when this POST hit the idempotency conflict and returned the pre-existing event instead of inserting (no second charge).',
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], FlowComputeEventDTO.prototype, "replayed", void 0);
