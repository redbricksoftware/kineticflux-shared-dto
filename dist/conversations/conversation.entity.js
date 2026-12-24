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
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, Unique, UpdateDateColumn, } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { Flow } from '../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { ChannelKindENUM } from '../shared/enums/conversation.enum.js';
/** Goes with its flow and its organization. A flow in the bin keeps its conversations. */
let Conversation = class Conversation {
    conversationId;
    organizationId;
    organization;
    flowId;
    flow;
    sessionId;
    channelKind;
    channelRef;
    summary;
    summarizedThroughSeq;
    lastMessageAt;
    createdAt;
    updatedAt;
};
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], Conversation.prototype, "conversationId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Conversation.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], Conversation.prototype, "organization", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid' }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], Conversation.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { nullable: false, onDelete: 'CASCADE' }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], Conversation.prototype, "flow", void 0);
__decorate([
    ApiProperty({ description: 'Derived session key, e.g. slack:T123:C456:1717.0042' }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Conversation.prototype, "sessionId", void 0);
__decorate([
    ApiProperty({ enum: ChannelKindENUM, enumName: 'ChannelKindENUM' }),
    Column({ type: 'enum', enum: ChannelKindENUM, enumName: 'channel_kind_enum', nullable: false }),
    __metadata("design:type", String)
], Conversation.prototype, "channelKind", void 0);
__decorate([
    ApiProperty({ description: 'Channel-specific reply addressing', type: 'object', additionalProperties: true }),
    Column({ type: 'jsonb', nullable: false, default: () => `'{}'` }),
    __metadata("design:type", Object)
], Conversation.prototype, "channelRef", void 0);
__decorate([
    ApiPropertyOptional({ description: 'Rolling summary of folded-off turns', type: String, nullable: true }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], Conversation.prototype, "summary", void 0);
__decorate([
    ApiProperty({ description: 'High-water mark: messages with seq <= this are folded into summary' }),
    Column({ type: 'int', nullable: false, default: 0 }),
    __metadata("design:type", Number)
], Conversation.prototype, "summarizedThroughSeq", void 0);
__decorate([
    ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Conversation.prototype, "lastMessageAt", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    CreateDateColumn({ type: 'timestamptz', name: 'createdAt' }),
    __metadata("design:type", Date)
], Conversation.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({ type: String, format: 'date-time' }),
    UpdateDateColumn({ type: 'timestamptz', name: 'updatedAt' }),
    __metadata("design:type", Date)
], Conversation.prototype, "updatedAt", void 0);
Conversation = __decorate([
    Entity('conversations'),
    Unique('uq_conversation_org_flow_session', ['organizationId', 'flowId', 'sessionId']),
    Index(['organizationId', 'sessionId']),
    Index('ix_conversations_flow', ['flowId'])
], Conversation);
export { Conversation };
