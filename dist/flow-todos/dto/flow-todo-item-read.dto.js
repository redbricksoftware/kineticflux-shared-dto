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
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';
export class FlowTodoItemRead {
    flowTodoItemId;
    flowId;
    text;
    kind;
    sortOrder;
    completedAt;
    completedByUserId;
    completedByName;
    createdByUserId;
    createdByName;
    createdAt;
    updatedAt;
}
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "flowTodoItemId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ maxLength: 500 }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "text", void 0);
__decorate([
    ApiProperty({ enum: FlowTodoKindENUM, enumName: 'FlowTodoKindENUM' }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "kind", void 0);
__decorate([
    ApiProperty({ type: Number }),
    __metadata("design:type", Number)
], FlowTodoItemRead.prototype, "sortOrder", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }),
    __metadata("design:type", Object)
], FlowTodoItemRead.prototype, "completedAt", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowTodoItemRead.prototype, "completedByUserId", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true, description: 'Display name of the completer; resolved by svc.' }),
    __metadata("design:type", Object)
], FlowTodoItemRead.prototype, "completedByName", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "createdByUserId", void 0);
__decorate([
    ApiProperty({ type: String, description: 'Display name of the author; resolved by svc.' }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "createdByName", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    __metadata("design:type", String)
], FlowTodoItemRead.prototype, "updatedAt", void 0);
