var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, UpdateDateColumn, } from 'typeorm';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Organization } from '../../auth/organization.entity.js';
import { User } from '../../auth/user.entity.js';
import { Flow } from '../../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../../shared/decorators/index.js';
import { FlowTodoKindENUM } from '../../shared/enums/flowTodoKind.enum.js';
let FlowTodoItem = class FlowTodoItem {
    flowTodoItemId;
    organizationId;
    organization;
    flowId;
    flow;
    text;
    kind;
    sortOrder;
    completedAt;
    completedByUserId;
    completedBy;
    createdByUserId;
    createdBy;
    createdAt;
    updatedAt;
};
__decorate([
    ApiProperty({ description: 'Flow todo item primary key (UUID v7).', type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], FlowTodoItem.prototype, "flowTodoItemId", void 0);
__decorate([
    ApiProperty({ description: 'Owning organization id.', type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowTodoItem.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { onDelete: 'CASCADE', nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], FlowTodoItem.prototype, "organization", void 0);
__decorate([
    ApiProperty({ description: 'Flow this item belongs to.', type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowTodoItem.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { onDelete: 'CASCADE', nullable: false }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], FlowTodoItem.prototype, "flow", void 0);
__decorate([
    ApiProperty({ description: 'Single-line item text.', type: String, maxLength: 500 }),
    Column({ type: 'varchar', length: 500, nullable: false }),
    __metadata("design:type", String)
], FlowTodoItem.prototype, "text", void 0);
__decorate([
    ApiProperty({ description: 'Whether the item is a todo or an idea.', enum: FlowTodoKindENUM, enumName: 'FlowTodoKindENUM' }),
    Column({ type: 'enum', enum: FlowTodoKindENUM, enumName: 'flow_todo_kind_enum' }),
    __metadata("design:type", String)
], FlowTodoItem.prototype, "kind", void 0);
__decorate([
    ApiProperty({ description: 'Fractional manual sort position among open items (drag inserts at midpoints).', type: Number }),
    Column({ type: 'double precision', nullable: false }),
    __metadata("design:type", Number)
], FlowTodoItem.prototype, "sortOrder", void 0);
__decorate([
    ApiPropertyOptional({ description: 'When the item was checked off; null while open.', type: String, format: 'date-time', nullable: true }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], FlowTodoItem.prototype, "completedAt", void 0);
__decorate([
    ApiPropertyOptional({ description: 'User who checked the item off; null while open.', type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], FlowTodoItem.prototype, "completedByUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'completedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], FlowTodoItem.prototype, "completedBy", void 0);
__decorate([
    ApiProperty({ description: 'User who created the item.', type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], FlowTodoItem.prototype, "createdByUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'RESTRICT', nullable: false }),
    JoinColumn({ name: 'createdByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], FlowTodoItem.prototype, "createdBy", void 0);
__decorate([
    ApiProperty({ description: 'ISO timestamp when the row was created.', type: String, format: 'date-time' }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], FlowTodoItem.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ description: 'ISO timestamp of the most recent update.', type: String, format: 'date-time' }),
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], FlowTodoItem.prototype, "updatedAt", void 0);
FlowTodoItem = __decorate([
    Entity({ name: 'flow_todo_items' }),
    Index('ix_flow_todo_items_org', ['organizationId']),
    Index('ix_flow_todo_items_flow', ['flowId'])
], FlowTodoItem);
export { FlowTodoItem };
