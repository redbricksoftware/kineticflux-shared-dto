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
import { Type } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsEnum, IsIn, IsInt, IsObject, IsOptional, IsString, IsUUID, MaxLength, Min, ValidateNested, } from 'class-validator';
import { ChannelKindENUM, ConversationRoleENUM, PrincipalTypeENUM } from '../shared/enums/conversation.enum.js';
export class NewConversationMessageDTO {
    role;
    text;
    senderName;
    senderPrincipalId;
    senderPrincipalType;
    contentBlocks;
}
__decorate([
    ApiProperty({ enum: ConversationRoleENUM }),
    IsEnum(ConversationRoleENUM),
    __metadata("design:type", String)
], NewConversationMessageDTO.prototype, "role", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    MaxLength(100_000),
    __metadata("design:type", String)
], NewConversationMessageDTO.prototype, "text", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], NewConversationMessageDTO.prototype, "senderName", void 0);
__decorate([
    ApiPropertyOptional(),
    IsOptional(),
    IsString(),
    __metadata("design:type", String)
], NewConversationMessageDTO.prototype, "senderPrincipalId", void 0);
__decorate([
    ApiPropertyOptional({ enum: PrincipalTypeENUM }),
    IsOptional(),
    IsEnum(PrincipalTypeENUM),
    __metadata("design:type", String)
], NewConversationMessageDTO.prototype, "senderPrincipalType", void 0);
__decorate([
    ApiPropertyOptional({ type: 'array', items: { type: 'object' } }),
    IsOptional(),
    IsArray(),
    __metadata("design:type", Array)
], NewConversationMessageDTO.prototype, "contentBlocks", void 0);
/**
 * The most messages one window answer holds. svc caps a larger `n` instead of
 * refusing it: a runner of an older version asks for 201 (window of 200, plus one).
 */
export const CONVERSATION_WINDOW_MAX = 200;
export class ConversationWindowRequestDTO {
    sessionId;
    flowId;
    // Mandatory run-binding (SVC-ARCH-002 / SVC-SEC-003): svc resolves the org from
    // this run row and rejects when the supplied flowId does not belong to the run's
    // org, so a worker executing org A's run cannot read org B's window by supplying
    // org B's flowId. Mirrors ConversationAppendRequestDTO.flowRunId.
    flowRunId;
    n;
    order;
    /**
     * Read forward: the OLDEST n messages with seq > afterSeq, ascending (whatever
     * `order` says), including those that the summary already covers. `hasMore`
     * then means that later messages exist. Without it: the latest n messages.
     */
    afterSeq;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], ConversationWindowRequestDTO.prototype, "sessionId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], ConversationWindowRequestDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], ConversationWindowRequestDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty({ description: `At most ${CONVERSATION_WINDOW_MAX} messages are returned, also for a larger n.` }),
    IsInt(),
    Min(1),
    __metadata("design:type", Number)
], ConversationWindowRequestDTO.prototype, "n", void 0);
__decorate([
    ApiProperty({ enum: ['ASC', 'DESC'] }),
    IsIn(['ASC', 'DESC']),
    __metadata("design:type", String)
], ConversationWindowRequestDTO.prototype, "order", void 0);
__decorate([
    ApiPropertyOptional({ minimum: 0, description: 'Return the oldest n messages with a higher seq, ascending.' }),
    IsOptional(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], ConversationWindowRequestDTO.prototype, "afterSeq", void 0);
export class ConversationAppendRequestDTO {
    sessionId;
    flowId;
    flowRunId;
    channelKind;
    channelRef;
    messages;
}
__decorate([
    ApiProperty(),
    IsString(),
    __metadata("design:type", String)
], ConversationAppendRequestDTO.prototype, "sessionId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], ConversationAppendRequestDTO.prototype, "flowId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], ConversationAppendRequestDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty({ enum: ChannelKindENUM }),
    IsEnum(ChannelKindENUM),
    __metadata("design:type", String)
], ConversationAppendRequestDTO.prototype, "channelKind", void 0);
__decorate([
    ApiProperty({ type: 'object', additionalProperties: true }),
    IsObject(),
    __metadata("design:type", Object)
], ConversationAppendRequestDTO.prototype, "channelRef", void 0);
__decorate([
    ApiProperty({ type: [NewConversationMessageDTO] }),
    IsArray(),
    ArrayMaxSize(8),
    ValidateNested({ each: true }),
    Type(() => NewConversationMessageDTO),
    __metadata("design:type", Array)
], ConversationAppendRequestDTO.prototype, "messages", void 0);
export class ConversationSummaryRequestDTO {
    conversationId;
    // Mandatory run-binding (SVC-ARCH-002 / SVC-SEC-003): svc resolves the org from
    // this run row and rejects when the supplied conversationId does not belong to the
    // run's org, so a worker executing org A's run cannot overwrite org B's summary.
    flowRunId;
    summary;
    summarizedThroughSeq;
}
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], ConversationSummaryRequestDTO.prototype, "conversationId", void 0);
__decorate([
    ApiProperty({ format: 'uuid' }),
    IsUUID(),
    __metadata("design:type", String)
], ConversationSummaryRequestDTO.prototype, "flowRunId", void 0);
__decorate([
    ApiProperty(),
    IsString(),
    MaxLength(100_000),
    __metadata("design:type", String)
], ConversationSummaryRequestDTO.prototype, "summary", void 0);
__decorate([
    ApiProperty(),
    IsInt(),
    Min(0),
    __metadata("design:type", Number)
], ConversationSummaryRequestDTO.prototype, "summarizedThroughSeq", void 0);
