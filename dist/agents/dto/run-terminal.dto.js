var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsBoolean, IsIn, IsInt, IsObject, IsOptional, IsString, MaxLength, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';
export const TERMINAL_STATUSES = [
    RunStatusENUM.SUCCEEDED,
    RunStatusENUM.FAILED,
    RunStatusENUM.TIMED_OUT,
    RunStatusENUM.CANCELLED,
];
/** Structured error payload carried on a terminal run status. */
export class RunErrorDto {
    type;
    message;
    // DTO-SEC-011: `stack` lands in FlowRun.error, which is served to external
    // webhook status pollers (WebhookRunStatusResponseDTO.error pass-through). The
    // agent MUST run the same stackRedactor as PostRunTerminalDTO (strip absolute
    // paths / interpolated secrets) BEFORE POSTing — this DTO does not redact for
    // it. Capped so an unbounded stack cannot bloat the error jsonb.
    stack;
}
__decorate([
    ApiProperty({ description: 'Machine-readable error type (e.g. COMPONENT_ERROR, TIMEOUT).', type: String }),
    IsString(),
    __metadata("design:type", String)
], RunErrorDto.prototype, "type", void 0);
__decorate([
    ApiProperty({ description: 'Human-readable error message.', type: String }),
    IsString(),
    __metadata("design:type", String)
], RunErrorDto.prototype, "message", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Pre-redacted stack trace, if available (max 8192 chars).', type: String }),
    IsOptional(),
    IsString(),
    MaxLength(8192),
    __metadata("design:type", String)
], RunErrorDto.prototype, "stack", void 0);
export class RunTerminalDto {
    status;
    result;
    error;
    retryable;
    attempt;
}
__decorate([
    IsIn([...TERMINAL_STATUSES]),
    ApiProperty({ enum: TERMINAL_STATUSES }),
    __metadata("design:type", Object)
], RunTerminalDto.prototype, "status", void 0);
__decorate([
    IsOptional(),
    IsObject(),
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], RunTerminalDto.prototype, "result", void 0);
__decorate([
    IsOptional(),
    ValidateNested(),
    Type(() => RunErrorDto),
    ApiPropertyOptional({ type: () => RunErrorDto }),
    __metadata("design:type", RunErrorDto)
], RunTerminalDto.prototype, "error", void 0);
__decorate([
    ApiPropertyOptional({
        type: Boolean,
        description: 'May the whole run be started again after this failure? svc starts it from the first step, so this is false as soon as a step has written something, or may have. ' +
            'An agent that does not send it (older than 2026-12) can not say, and its run is not repeated.',
    }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], RunTerminalDto.prototype, "retryable", void 0);
__decorate([
    ApiPropertyOptional({
        type: Number,
        description: 'The attempt that this report is about, from the run snapshot. An agent sends a report again when it got no answer; by then a later attempt may have begun, which the report must not end. Not sent by agents older than 2026-12.',
    }),
    IsOptional(),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], RunTerminalDto.prototype, "attempt", void 0);
