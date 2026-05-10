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
exports.SubmitAssistFormDTO = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const maxJsonSize_validator_1 = require("../shared/validators/maxJsonSize.validator");
class SubmitAssistFormDTO {
    callId;
    values;
}
exports.SubmitAssistFormDTO = SubmitAssistFormDTO;
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsUUID)(),
    (0, swagger_1.ApiProperty)({
        description: 'callId from the form-prompt block being resumed.',
        example: '6c2f1a8e-4b21-4d2a-9f33-1a2b3c4d5e6f',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], SubmitAssistFormDTO.prototype, "callId", void 0);
__decorate([
    (0, class_validator_1.IsObject)(),
    (0, maxJsonSize_validator_1.MaxJsonSize)(64 * 1024),
    (0, swagger_1.ApiProperty)({
        description: 'fieldName -> value map. Secret fields are replaced with { variableName } references created via the secrets-from-form endpoint; never send raw secrets here. Serialized JSON capped at 64 KB.',
        type: 'object',
        additionalProperties: true,
    }),
    __metadata("design:type", Object)
], SubmitAssistFormDTO.prototype, "values", void 0);
