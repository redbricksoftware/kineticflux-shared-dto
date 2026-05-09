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
exports.UpsertComponentAIMetadataDTO = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class UpsertComponentAIMetadataDTO {
    aiSummary;
    aiSystemPromptNotes;
}
exports.UpsertComponentAIMetadataDTO = UpsertComponentAIMetadataDTO;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Short DB-stored summary describing the component for AI features. Pass `null` to clear; absence leaves the value unchanged.',
        example: 'Send a message to a Slack channel as a bot user.',
        type: String,
        maxLength: 2000,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(2000),
    __metadata("design:type", Object)
], UpsertComponentAIMetadataDTO.prototype, "aiSummary", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Longer DB-stored notes appended to the system prompt when the AI Integration Builder selects this component. Pass `null` to clear.',
        example: 'Prefer channel IDs over names. Format messages with mrkdwn.',
        type: String,
        maxLength: 8000,
        nullable: true,
    }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateIf)((_, v) => v !== null),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(8000),
    __metadata("design:type", Object)
], UpsertComponentAIMetadataDTO.prototype, "aiSystemPromptNotes", void 0);
