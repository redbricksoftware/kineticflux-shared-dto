var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsArray, IsBoolean, IsEnum, IsOptional, IsString, Matches, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { FlowIoTypeENUM } from '../shared/enums/flowIo.enum.js';
/** One declared input or output field of a flow's typed interface. */
export class FlowIoFieldDTO {
    name;
    type;
    required;
    description;
    default;
    enumValues;
}
__decorate([
    ApiProperty({ description: 'Field key. Letter-first; becomes a JSON/tool-arg key.', example: 'userName' }),
    Matches(/^[A-Za-z][A-Za-z0-9_]*$/, { message: 'name must be letter-first alphanumeric/underscore' }),
    __metadata("design:type", String)
], FlowIoFieldDTO.prototype, "name", void 0);
__decorate([
    ApiProperty({ enum: FlowIoTypeENUM, enumName: 'FlowIoTypeENUM' }),
    IsEnum(FlowIoTypeENUM),
    __metadata("design:type", String)
], FlowIoFieldDTO.prototype, "type", void 0);
__decorate([
    ApiProperty({ description: 'Whether the caller must supply this field.' }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], FlowIoFieldDTO.prototype, "required", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Human/agent-facing description of the field.' }),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], FlowIoFieldDTO.prototype, "description", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Default applied when an optional field is omitted.' }),
    IsOptional(),
    __metadata("design:type", Object)
], FlowIoFieldDTO.prototype, "default", void 0);
__decorate([
    ApiPropertyOptional({ type: [String], description: 'Allowed values when type === ENUM.' }),
    IsOptional(),
    IsArray(),
    IsString({ each: true }),
    __metadata("design:type", Array)
], FlowIoFieldDTO.prototype, "enumValues", void 0);
/** A flow version's typed I/O signature, derived from its FlowInputTrigger. */
export class FlowInterfaceDTO {
    inputs;
    outputs;
    hash;
    callable;
}
__decorate([
    ApiProperty({ type: [FlowIoFieldDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => FlowIoFieldDTO),
    __metadata("design:type", Array)
], FlowInterfaceDTO.prototype, "inputs", void 0);
__decorate([
    ApiProperty({ type: [FlowIoFieldDTO] }),
    IsArray(),
    ValidateNested({ each: true }),
    Type(() => FlowIoFieldDTO),
    __metadata("design:type", Array)
], FlowInterfaceDTO.prototype, "outputs", void 0);
__decorate([
    ApiProperty({ description: 'Canonical-JSON sha256 over (inputs,outputs) sorted by name — for later drift detection.' }),
    IsString(),
    __metadata("design:type", String)
], FlowInterfaceDTO.prototype, "hash", void 0);
__decorate([
    ApiProperty({ description: 'True iff the version graph contains a FlowInputTrigger.' }),
    IsBoolean(),
    __metadata("design:type", Boolean)
], FlowInterfaceDTO.prototype, "callable", void 0);
