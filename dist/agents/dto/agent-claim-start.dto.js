var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';
/**
 * Optional body for `POST /agent/runs/:flowRunId/start`. The on-prem agent
 * sends the runner build version + its stable boot instance name so svc can
 * persist them onto the FlowRun at claim time (parity with the cloud worker,
 * which writes them directly via markRunning). Both fields are optional so an
 * older agent that sends an empty body still claims successfully.
 */
export class AgentClaimStartDTO {
    runnerVersion;
    runnerInstanceId;
}
__decorate([
    ApiPropertyOptional({ description: 'Runner package.json version, e.g. "1.4.2".', type: String }),
    IsOptional(),
    IsString(),
    MaxLength(64),
    __metadata("design:type", String)
], AgentClaimStartDTO.prototype, "runnerVersion", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Stable friendly runner instance name, e.g. "brave-amber-otter".', type: String }),
    IsOptional(),
    IsString(),
    MaxLength(128),
    __metadata("design:type", String)
], AgentClaimStartDTO.prototype, "runnerInstanceId", void 0);
