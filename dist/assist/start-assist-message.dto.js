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
exports.StartAssistMessageDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const submit_assist_form_dto_1 = require("./submit-assist-form.dto");
/**
 * Body of `POST /organizations/:orgId/flows/:flowId/assist/messages`.
 *
 * INVARIANT: exactly one of `text` or `formSubmission` must be provided.
 * Enforced server-side in `AssistController.messages` because class-validator
 * cannot express the exactly-one-of constraint cleanly. Both-empty and
 * both-set requests return 400.
 */
class StartAssistMessageDTO {
    text;
    formSubmission;
}
exports.StartAssistMessageDTO = StartAssistMessageDTO;
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.MaxLength)(8000),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Plain user text (mutually exclusive with formSubmission, max 8000 chars).',
        example: 'Add a Slack notifier after the Filter component.',
        type: String,
        maxLength: 8000,
    }),
    __metadata("design:type", String)
], StartAssistMessageDTO.prototype, "text", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.ValidateNested)(),
    (0, class_transformer_1.Type)(() => submit_assist_form_dto_1.SubmitAssistFormDTO),
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Form submission resuming a prior form-prompt block (mutually exclusive with text).',
        type: () => submit_assist_form_dto_1.SubmitAssistFormDTO,
    }),
    __metadata("design:type", submit_assist_form_dto_1.SubmitAssistFormDTO)
], StartAssistMessageDTO.prototype, "formSubmission", void 0);
