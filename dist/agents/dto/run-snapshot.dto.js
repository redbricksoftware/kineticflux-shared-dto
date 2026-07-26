var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, Max, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { SCHEMA_VALIDATE_TIMEOUT_MS_MAX, SCHEMA_VALIDATE_TIMEOUT_MS_MIN, } from '../../platform-settings/schemaValidateTimeout.js';
export class RunSnapshotFlowRunDto {
    flowRunId;
    flowId;
    organizationId;
    inputs;
    timeoutSeconds;
    attempt;
    maxRetries;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], RunSnapshotFlowRunDto.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], RunSnapshotFlowRunDto.prototype, "flowId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], RunSnapshotFlowRunDto.prototype, "organizationId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Object)
], RunSnapshotFlowRunDto.prototype, "inputs", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], RunSnapshotFlowRunDto.prototype, "timeoutSeconds", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], RunSnapshotFlowRunDto.prototype, "attempt", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Number)
], RunSnapshotFlowRunDto.prototype, "maxRetries", void 0);
export class RunSnapshotFlowDto {
    flowId;
    name;
    data;
}
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], RunSnapshotFlowDto.prototype, "flowId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], RunSnapshotFlowDto.prototype, "name", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Object)
], RunSnapshotFlowDto.prototype, "data", void 0);
export class RunSnapshotActorContextDto {
    userId;
    organizationId;
}
__decorate([
    ApiProperty({ nullable: true }),
    __metadata("design:type", Object)
], RunSnapshotActorContextDto.prototype, "userId", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", String)
], RunSnapshotActorContextDto.prototype, "organizationId", void 0);
/**
 * FU#13 — per-run engine limits resolved by svc and shipped to the on-prem
 * agent on its run snapshot. A NAMESPACE, not a flat field: future engine
 * limits join this object rather than sprawling across RunSnapshotDto.
 *
 * Every member is optional, so the DTO stays additive in BOTH skew directions:
 * an older agent ignores the key entirely, and a newer agent tolerates an svc
 * that does not yet populate it (falling back to its own env → compiled
 * default). Values are already clamped by svc; the bounds are restated here so
 * a wire payload outside the accepted range is rejected structurally.
 */
export class RunSnapshotLimitsDto {
    schemaValidateTimeoutMs;
}
__decorate([
    ApiPropertyOptional({
        description: 'Hard wall-clock deadline (ms) for one off-thread JSON-Schema compile+validate. ' +
            'Platform setting `schema_validate_timeout_ms`, clamped to [10, 5000] by svc.',
        example: 250,
        minimum: SCHEMA_VALIDATE_TIMEOUT_MS_MIN,
        maximum: SCHEMA_VALIDATE_TIMEOUT_MS_MAX,
        type: Number,
    }),
    IsOptional(),
    IsInt(),
    Min(SCHEMA_VALIDATE_TIMEOUT_MS_MIN),
    Max(SCHEMA_VALIDATE_TIMEOUT_MS_MAX),
    __metadata("design:type", Number)
], RunSnapshotLimitsDto.prototype, "schemaValidateTimeoutMs", void 0);
export class RunSnapshotDto {
    flowRun;
    flow;
    actorContext;
    /**
     * FU#13 — optional per-run engine limits. OMITTED (not null) when svc cannot
     * resolve them, so the agent falls through to its own env → default
     * precedence rather than being handed a meaningless value.
     */
    limits;
    // Plaintext map of every secret this run needs, intentionally serialized to
    // the on-prem agent over the wire, so it is hidden from Swagger. Do NOT add
    // @Exclude here — the agent depends on this payload at run time.
    //
    // DTO-SEC-010 — LOGGING CONTRACT (MUST hold on every code path that touches a
    // RunSnapshotDto): this DTO MUST NOT be passed to any request/response/error
    // logger. The platform logger redacts by KEY name, and the inner keys here are
    // user-chosen secret variable names (e.g. 'myVar') that will NOT match the
    // redaction heuristics — only the outer key 'resolvedSecrets' does. The
    // dispatch endpoint therefore must never log the raw snapshot; log an
    // allowlisted projection (flowRunId/flowId/organizationId) instead. The key
    // name 'resolvedSecrets' is kept on the logger SENSITIVE_KEYS list so that if a
    // snapshot is ever logged as a nested value the whole map is masked.
    resolvedSecrets;
}
__decorate([
    ApiProperty({ type: RunSnapshotFlowRunDto }),
    __metadata("design:type", RunSnapshotFlowRunDto)
], RunSnapshotDto.prototype, "flowRun", void 0);
__decorate([
    ApiProperty({ type: RunSnapshotFlowDto }),
    __metadata("design:type", RunSnapshotFlowDto)
], RunSnapshotDto.prototype, "flow", void 0);
__decorate([
    ApiProperty({ type: RunSnapshotActorContextDto }),
    __metadata("design:type", RunSnapshotActorContextDto)
], RunSnapshotDto.prototype, "actorContext", void 0);
__decorate([
    ApiPropertyOptional({ type: () => RunSnapshotLimitsDto }),
    IsOptional(),
    ValidateNested(),
    Type(() => RunSnapshotLimitsDto),
    __metadata("design:type", RunSnapshotLimitsDto)
], RunSnapshotDto.prototype, "limits", void 0);
__decorate([
    ApiHideProperty(),
    __metadata("design:type", Object)
], RunSnapshotDto.prototype, "resolvedSecrets", void 0);
