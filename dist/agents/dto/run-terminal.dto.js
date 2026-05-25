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
exports.RunTerminalDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const flowRun_enum_1 = require("../../shared/enums/flowRun.enum");
const TERMINAL_STATUSES = [
    flowRun_enum_1.RunStatusENUM.SUCCEEDED,
    flowRun_enum_1.RunStatusENUM.FAILED,
    flowRun_enum_1.RunStatusENUM.TIMED_OUT,
];
class RunTerminalDto {
    status;
    result;
    error;
}
exports.RunTerminalDto = RunTerminalDto;
__decorate([
    (0, class_validator_1.IsEnum)(flowRun_enum_1.RunStatusENUM),
    (0, swagger_1.ApiProperty)({ enum: TERMINAL_STATUSES }),
    __metadata("design:type", Object)
], RunTerminalDto.prototype, "status", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], RunTerminalDto.prototype, "result", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsObject)(),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], RunTerminalDto.prototype, "error", void 0);
