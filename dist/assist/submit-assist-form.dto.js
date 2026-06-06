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
import { IsObject, IsString, Matches, MaxLength } from 'class-validator';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
export class SubmitAssistFormDTO {
    callId;
    values;
}
__decorate([
    IsString(),
    MaxLength(128),
    Matches(/^[A-Za-z0-9_-]+$/, { message: 'callId must be alphanumeric/underscore/hyphen' }),
    ApiProperty({
        description: 'callId from the form-prompt or confirmation-required block being resumed (a uuid for forms, or an Anthropic tool_use id like "toolu_..." for confirmations).',
        example: 'toolu_01A09q90qw90lq917835lq9',
        type: String,
    }),
    __metadata("design:type", String)
], SubmitAssistFormDTO.prototype, "callId", void 0);
__decorate([
    IsObject(),
    MaxJsonSize(64 * 1024),
    ApiProperty({
        description: 'fieldName -> value map. Secret fields are replaced with { variableName } references created via the secrets-from-form endpoint; never send raw secrets here. Serialized JSON capped at 64 KB.',
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], SubmitAssistFormDTO.prototype, "values", void 0);
