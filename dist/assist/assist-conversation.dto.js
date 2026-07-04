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
import { IsEnum, IsOptional, IsUUID } from 'class-validator';
import { AssistConversationKindENUM } from '../shared/enums/assistConversationKind.enum.js';
import { AssistMessageDTO } from './assist-message.dto.js';
export class AssistConversationDTO {
    id;
    organizationId;
    kind;
    title;
    flowId;
    ownerUserId;
    createdByUserId;
    greeted;
    archived;
    createdAt;
    updatedAt;
    messages;
}
__decorate([
    ApiProperty({
        description: 'Conversation primary key.',
        example: 'd0d0d0d0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "id", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization.',
        example: 'a0a0a0a0-1111-2222-3333-444444444444',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({ enum: AssistConversationKindENUM }),
    IsEnum(AssistConversationKindENUM),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "kind", void 0);
__decorate([
    ApiProperty({
        description: 'List label. Fallback (truncated first user message) is set at creation for ORG conversations; an LLM-generated title overwrites it. Null on legacy/FLOW rows.',
        type: String,
        nullable: true,
    }),
    __metadata("design:type", Object)
], AssistConversationDTO.prototype, "title", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', nullable: true }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], AssistConversationDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ type: String, format: 'uuid', nullable: true }),
    IsOptional(),
    IsUUID(),
    __metadata("design:type", Object)
], AssistConversationDTO.prototype, "ownerUserId", void 0);
__decorate([
    ApiProperty({
        description: 'User who created the conversation (one active conversation per (flow, user)).',
        example: 'c1c1c1c1-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "createdByUserId", void 0);
__decorate([
    ApiProperty({
        description: 'True after the proactive greeting has been emitted at least once.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistConversationDTO.prototype, "greeted", void 0);
__decorate([
    ApiProperty({
        description: 'True when the conversation was archived via reset; archived conversations are not returned by GET conversation.',
        example: false,
        type: Boolean,
    }),
    __metadata("design:type", Boolean)
], AssistConversationDTO.prototype, "archived", void 0);
__decorate([
    ApiProperty({
        description: 'ISO-8601 creation timestamp.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({
        description: 'ISO-8601 last-update timestamp.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    __metadata("design:type", String)
], AssistConversationDTO.prototype, "updatedAt", void 0);
__decorate([
    ApiProperty({
        description: 'Ordered (createdAt asc) messages on this conversation.',
        type: () => [AssistMessageDTO],
    }),
    __metadata("design:type", Array)
], AssistConversationDTO.prototype, "messages", void 0);
