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
exports.PostRunTerminalDTO = exports.TERMINAL_STATUS_VALUES = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
exports.TERMINAL_STATUS_VALUES = [
    'FAILED',
    'SUCCEEDED',
    'TIMED_OUT',
    'CANCELLED',
];
/**
 * Payload for `POST /internal/runs/:flowRunId/terminal`.
 *
 * Posted by the runner immediately after writing the terminal `FlowRun.status`
 * to the DB. Svc validates, cross-checks `organizationId` against the row,
 * and fires the matching event on `KFEventEmitterV2`:
 *   FAILED     → run.failed
 *   SUCCEEDED  → run.completed
 *   TIMED_OUT  → run.timedOut
 *   CANCELLED  → run.cancelled
 *
 * See: meta/docs/superpowers/specs/2026-05-10-runner-terminal-events-bridge-design.md §5
 */
class PostRunTerminalDTO {
    organizationId;
    flowId;
    flowName;
    status;
    errorType;
    errorMessage;
    finishedAt;
}
exports.PostRunTerminalDTO = PostRunTerminalDTO;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Org of the FlowRun. Cross-checked server-side.' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Flow the run belongs to.' }),
    (0, class_validator_1.IsUUID)(),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "flowId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Denormalised flow name for human-readable alert titles.',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", Object)
], PostRunTerminalDTO.prototype, "flowName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Terminal status of the run.',
        enum: ['FAILED', 'SUCCEEDED', 'TIMED_OUT', 'CANCELLED'],
    }),
    (0, class_validator_1.IsIn)(exports.TERMINAL_STATUS_VALUES),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Coarse error category, already redacted by stackRedactor.',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", Object)
], PostRunTerminalDTO.prototype, "errorType", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Top-level error message (already redacted).',
        type: String,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", Object)
], PostRunTerminalDTO.prototype, "errorMessage", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'ISO timestamp the runner wrote the terminal status.',
        example: '2026-05-10T12:34:56.000Z',
    }),
    (0, class_validator_1.IsISO8601)(),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "finishedAt", void 0);
