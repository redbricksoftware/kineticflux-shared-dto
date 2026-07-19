var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { RunStatusENUM, RunTriggerENUM } from '../shared/enums/flowRun.enum.js';
/** Read-time preflight telling the UI which rerun actions are valid (spec D7). Never persisted. */
export class RerunOptionsDTO {
    rerunnable;
    hasOriginalInputs;
    flowRequiresInput;
    flowRequiresInputOriginal;
    versionDiffers;
    flowDeleted;
    flowPublished;
}
__decorate([
    ApiProperty({ description: 'Run is terminal, kind=FULL, and its flow is not deleted' }),
    __metadata("design:type", Boolean)
], RerunOptionsDTO.prototype, "rerunnable", void 0);
__decorate([
    ApiProperty({ description: 'Original run stored non-empty inputs (offload marker counts as present)' }),
    __metadata("design:type", Boolean)
], RerunOptionsDTO.prototype, "hasOriginalInputs", void 0);
__decorate([
    ApiProperty({ description: 'Flow interface is callable with at least one required input' }),
    __metadata("design:type", Boolean)
], RerunOptionsDTO.prototype, "flowRequiresInput", void 0);
__decorate([
    ApiProperty({ description: "Original run's own version interface declares required inputs — gates versionMode ORIGINAL for inputMode NONE" }),
    __metadata("design:type", Boolean)
], RerunOptionsDTO.prototype, "flowRequiresInputOriginal", void 0);
__decorate([
    ApiProperty({ description: "Original run's flowVersionId differs from the flow's current publishedVersionId" }),
    __metadata("design:type", Boolean)
], RerunOptionsDTO.prototype, "versionDiffers", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], RerunOptionsDTO.prototype, "flowDeleted", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Boolean)
], RerunOptionsDTO.prototype, "flowPublished", void 0);
/** One link of a rerun chain, oldest-first (spec D4). */
export class RunChainEntryDTO {
    flowRunId;
    status;
    enqueuedAt;
    finishedAt;
    triggeredBy;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], RunChainEntryDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty({ enum: RunStatusENUM, enumName: 'RunStatusENUM' }),
    __metadata("design:type", String)
], RunChainEntryDTO.prototype, "status", void 0);
__decorate([
    ApiProperty(),
    __metadata("design:type", Date)
], RunChainEntryDTO.prototype, "enqueuedAt", void 0);
__decorate([
    ApiProperty({ nullable: true, type: Date }),
    __metadata("design:type", Object)
], RunChainEntryDTO.prototype, "finishedAt", void 0);
__decorate([
    ApiProperty({ enum: RunTriggerENUM, enumName: 'RunTriggerENUM' }),
    __metadata("design:type", String)
], RunChainEntryDTO.prototype, "triggeredBy", void 0);
