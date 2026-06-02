var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { IsIn, IsObject, IsOptional } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RunStatusENUM } from '../../shared/enums/flowRun.enum.js';
export const TERMINAL_STATUSES = [
    RunStatusENUM.SUCCEEDED,
    RunStatusENUM.FAILED,
    RunStatusENUM.TIMED_OUT,
    RunStatusENUM.CANCELLED,
];
export class RunTerminalDto {
    status;
    result;
    error;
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
    IsObject(),
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], RunTerminalDto.prototype, "error", void 0);
