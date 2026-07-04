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
import { Type } from 'class-transformer';
import { IsOptional, IsString, IsUUID, MaxLength, ValidateNested } from 'class-validator';
import { SubmitAssistFormDTO } from './submit-assist-form.dto.js';
/**
 * Body of `POST /organizations/:orgId/flows/:flowId/assist/messages`.
 *
 * INVARIANT: exactly one of `text` or `formSubmission` must be provided.
 * Enforced server-side in `AssistController.messages` because class-validator
 * cannot express the exactly-one-of constraint cleanly. Both-empty and
 * both-set requests return 400.
 */
export class StartAssistMessageDTO {
    text;
    formSubmission;
    conversationId;
}
__decorate([
    IsOptional(),
    IsString(),
    MaxLength(8000),
    ApiPropertyOptional({
        description: 'Plain user text (mutually exclusive with formSubmission, max 8000 chars).',
        example: 'Add a Slack notifier after the Filter component.',
        type: String,
        maxLength: 8000,
    }),
    __metadata("design:type", String)
], StartAssistMessageDTO.prototype, "text", void 0);
__decorate([
    IsOptional(),
    ValidateNested(),
    Type(() => SubmitAssistFormDTO),
    ApiPropertyOptional({
        description: 'Form submission resuming a prior form-prompt block (mutually exclusive with text).',
        type: () => SubmitAssistFormDTO,
    }),
    __metadata("design:type", SubmitAssistFormDTO)
], StartAssistMessageDTO.prototype, "formSubmission", void 0);
__decorate([
    IsOptional(),
    IsUUID(),
    ApiPropertyOptional({
        description: 'ORG surface only: target conversation to append to. Absent → a new conversation is lazily created (text turns only). Ignored on the FLOW surface.',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], StartAssistMessageDTO.prototype, "conversationId", void 0);
