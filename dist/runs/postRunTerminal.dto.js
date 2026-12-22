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
import { IsBoolean, IsIn, IsISO8601, IsOptional, IsString, IsUUID, MaxLength, ValidateIf, } from 'class-validator';
export const TERMINAL_STATUS_VALUES = [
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
export class PostRunTerminalDTO {
    organizationId;
    flowId;
    flowName;
    status;
    errorType;
    errorMessage;
    finishedAt;
    runFinishedSent;
}
__decorate([
    ApiProperty({ description: 'Org of the FlowRun. Cross-checked server-side.' }),
    IsUUID(),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ description: 'Flow the run belongs to.' }),
    IsUUID(),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "flowId", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Denormalised flow name for human-readable alert titles.',
        type: String,
        nullable: true,
    }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsString(),
    MaxLength(255),
    __metadata("design:type", Object)
], PostRunTerminalDTO.prototype, "flowName", void 0);
__decorate([
    ApiProperty({
        description: 'Terminal status of the run.',
        enum: ['FAILED', 'SUCCEEDED', 'TIMED_OUT', 'CANCELLED'],
    }),
    IsIn(TERMINAL_STATUS_VALUES),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Coarse error category, already redacted by stackRedactor.',
        type: String,
        nullable: true,
    }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsString(),
    MaxLength(64),
    __metadata("design:type", Object)
], PostRunTerminalDTO.prototype, "errorType", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Top-level error message (already redacted).',
        type: String,
        nullable: true,
    }),
    IsOptional(),
    ValidateIf((_, v) => v !== null),
    IsString(),
    MaxLength(2000),
    __metadata("design:type", Object)
], PostRunTerminalDTO.prototype, "errorMessage", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp the runner wrote the terminal status.',
        example: '2026-05-10T12:34:56.000Z',
    }),
    IsISO8601(),
    __metadata("design:type", String)
], PostRunTerminalDTO.prototype, "finishedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Does the runner send `run-finished` on the event stream itself? False when no engine came to its end (lost worker, lost job, failure before the start); svc then sends it, so that open live views end. Not sent by runners older than 2026-12.',
        type: Boolean,
    }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], PostRunTerminalDTO.prototype, "runFinishedSent", void 0);
