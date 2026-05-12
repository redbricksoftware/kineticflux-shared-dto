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
exports.WebhookRunStatusResponseDTO = exports.WebhookRunStatusLinksDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const flowRun_enum_1 = require("../shared/enums/flowRun.enum");
class WebhookRunStatusLinksDTO {
    self;
}
exports.WebhookRunStatusLinksDTO = WebhookRunStatusLinksDTO;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Self link — the URL the caller is currently polling.',
        example: '/webhooks/019e1711-ef2a-7935-9374-bb1d0389b913/019e1c26-0259-7f5e-95ea-a9e0f60960bc/runs/019e1c2e-5df4-7677-9bac-bed2516120a5',
        type: String,
    }),
    __metadata("design:type", String)
], WebhookRunStatusLinksDTO.prototype, "self", void 0);
class WebhookRunStatusResponseDTO {
    flowRunId;
    flowId;
    triggerId;
    status;
    enqueuedAt;
    startedAt;
    finishedAt;
    durationMs;
    result;
    error;
    links;
}
exports.WebhookRunStatusResponseDTO = WebhookRunStatusResponseDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow run id.', example: '019e1c2e-5df4-7677-9bac-bed2516120a5', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], WebhookRunStatusResponseDTO.prototype, "flowRunId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow id this run belongs to.', example: '019e1711-ef2a-7935-9374-bb1d0389b913', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], WebhookRunStatusResponseDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Trigger id that initiated this run.', example: '019e1c26-0259-7f5e-95ea-a9e0f60960bc', type: String, format: 'uuid' }),
    __metadata("design:type", String)
], WebhookRunStatusResponseDTO.prototype, "triggerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: flowRun_enum_1.RunStatusENUM, enumName: 'RunStatusENUM', description: 'Current run lifecycle status.', example: flowRun_enum_1.RunStatusENUM.RUNNING }),
    __metadata("design:type", String)
], WebhookRunStatusResponseDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the run was enqueued.', example: '2026-05-12T18:23:11.482Z', type: String, format: 'date-time' }),
    __metadata("design:type", String)
], WebhookRunStatusResponseDTO.prototype, "enqueuedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the worker began executing this run; null while QUEUED.', example: '2026-05-12T18:23:12.901Z', type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], WebhookRunStatusResponseDTO.prototype, "startedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'When the run reached a terminal state; null while in-flight.', example: null, type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], WebhookRunStatusResponseDTO.prototype, "finishedAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Run duration in ms; null until terminal.', example: null, type: Number, nullable: true }),
    __metadata("design:type", Object)
], WebhookRunStatusResponseDTO.prototype, "durationMs", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: "Engine's final result envelope (FlowRun.result pass-through). Non-null only after SUCCEEDED.",
        nullable: true,
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], WebhookRunStatusResponseDTO.prototype, "result", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Terminal error JSON (FlowRun.error pass-through). Non-null only on FAILED / TIMED_OUT / CANCELLED.',
        nullable: true,
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], WebhookRunStatusResponseDTO.prototype, "error", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: WebhookRunStatusLinksDTO }),
    __metadata("design:type", WebhookRunStatusLinksDTO)
], WebhookRunStatusResponseDTO.prototype, "links", void 0);
