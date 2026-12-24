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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Conversation } from './conversation.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { ConversationRoleENUM, PrincipalTypeENUM } from '../shared/enums/conversation.enum.js';
let ConversationMessage = class ConversationMessage {
    conversationMessageId;
    organizationId;
    // The one of its conversation. The database has a foreign key only there.
    organization;
    conversationId;
    conversation;
    flowRunId;
    seq;
    role;
    senderName;
    senderPrincipalId;
    senderPrincipalType;
    text;
    contentBlocks;
    createdAt;
};
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ConversationMessage.prototype, "conversationMessageId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConversationMessage.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, createForeignKeyConstraints: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ConversationMessage.prototype, "organization", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ConversationMessage.prototype, "conversationId", void 0);
__decorate([
    ManyToOne(() => Conversation, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'conversationId', referencedColumnName: 'conversationId' }),
    __metadata("design:type", Object)
], ConversationMessage.prototype, "conversation", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'uuid', nullable: true }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ConversationMessage.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty({ description: 'Monotonic per-conversation sequence' }),
    Column({ type: 'int', nullable: false }),
    __metadata("design:type", Number)
], ConversationMessage.prototype, "seq", void 0);
__decorate([
    ApiProperty({ enum: ConversationRoleENUM, enumName: 'ConversationRoleENUM' }),
    Column({ type: 'enum', enum: ConversationRoleENUM, enumName: 'conversation_role_enum', nullable: false }),
    __metadata("design:type", String)
], ConversationMessage.prototype, "role", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ConversationMessage.prototype, "senderName", void 0);
__decorate([
    ApiPropertyOptional({ type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ConversationMessage.prototype, "senderPrincipalId", void 0);
__decorate([
    ApiPropertyOptional({ enum: PrincipalTypeENUM, enumName: 'PrincipalTypeENUM', nullable: true }),
    Column({ type: 'enum', enum: PrincipalTypeENUM, enumName: 'principal_type_enum', nullable: true }),
    __metadata("design:type", Object)
], ConversationMessage.prototype, "senderPrincipalType", void 0);
__decorate([
    ApiProperty({ type: String }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ConversationMessage.prototype, "text", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Optional rich content blocks', type: 'object', additionalProperties: true, nullable: true }),
    Column({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], ConversationMessage.prototype, "contentBlocks", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    CreateDateColumn({ type: 'timestamptz', name: 'createdAt' }),
    __metadata("design:type", Date)
], ConversationMessage.prototype, "createdAt", void 0);
ConversationMessage = __decorate([
    Entity('conversation_messages'),
    Index(['conversationId', 'seq'])
], ConversationMessage);
export { ConversationMessage };
