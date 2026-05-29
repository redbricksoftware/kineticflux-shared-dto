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
import { IsEnum, IsInt, IsObject, IsOptional, IsString, Min } from 'class-validator';
import { CredentialTestStatusENUM } from '../shared/enums/index.js';
export class CredentialTestRequestDTO {
    fields;
}
__decorate([
    ApiProperty({ description: 'Field values keyed by CredentialFieldDTO.key. SECRET-typed fields travel over TLS only.' }),
    IsObject(),
    __metadata("design:type", Object)
], CredentialTestRequestDTO.prototype, "fields", void 0);
export class CredentialTestResponseDTO {
    status;
    durationMs;
    reason;
}
__decorate([
    ApiProperty({ enum: CredentialTestStatusENUM }),
    IsEnum(CredentialTestStatusENUM),
    __metadata("design:type", String)
], CredentialTestResponseDTO.prototype, "status", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], CredentialTestResponseDTO.prototype, "durationMs", void 0);
__decorate([
    ApiProperty({ required: false }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], CredentialTestResponseDTO.prototype, "reason", void 0);
