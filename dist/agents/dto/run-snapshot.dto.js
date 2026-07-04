var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiHideProperty, ApiProperty } from '@nestjs/swagger';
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
export class RunSnapshotDto {
    flowRun;
    flow;
    actorContext;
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
    ApiHideProperty(),
    __metadata("design:type", Object)
], RunSnapshotDto.prototype, "resolvedSecrets", void 0);
