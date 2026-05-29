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
import { IsObject, IsString, IsUUID } from 'class-validator';
import { MaxJsonSize } from '../shared/validators/maxJsonSize.validator.js';
export class SubmitAssistFormDTO {
    callId;
    values;
}
__decorate([
    IsString(),
    IsUUID(),
    ApiProperty({
        description: 'callId from the form-prompt block being resumed.',
        example: '6c2f1a8e-4b21-4d2a-9f33-1a2b3c4d5e6f',
        type: String,
        format: 'uuid',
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
