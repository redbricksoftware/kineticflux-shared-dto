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
import { Transform } from 'class-transformer';
import { IsBoolean, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, MaxLength } from 'class-validator';
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';
export class UpdateFlowTodoItemDTO {
    text;
    kind;
    sortOrder;
    completed;
}
__decorate([
    ApiPropertyOptional({ maxLength: 500 }),
    IsOptional(),
    Transform(({ value }) => (typeof value === 'string' ? value.trim() : value)),
    IsString(),
    IsNotEmpty(),
    MaxLength(500),
    __metadata("design:type", String)
], UpdateFlowTodoItemDTO.prototype, "text", void 0);
__decorate([
    ApiPropertyOptional({ enum: FlowTodoKindENUM, enumName: 'FlowTodoKindENUM' }),
    IsOptional(),
    IsEnum(FlowTodoKindENUM),
    __metadata("design:type", String)
], UpdateFlowTodoItemDTO.prototype, "kind", void 0);
__decorate([
    ApiPropertyOptional({ description: 'New fractional sort position (drag reorder).' }),
    IsOptional(),
    IsNumber(),
    __metadata("design:type", Number)
], UpdateFlowTodoItemDTO.prototype, "sortOrder", void 0);
__decorate([
    ApiPropertyOptional({ description: 'true → mark completed by the acting user; false → reopen. The API never accepts completedAt/completedByUserId directly.' }),
    IsOptional(),
    IsBoolean(),
    __metadata("design:type", Boolean)
], UpdateFlowTodoItemDTO.prototype, "completed", void 0);
