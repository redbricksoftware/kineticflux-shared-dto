import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  ArrayMaxSize, IsArray, IsEnum, IsIn, IsInt, IsObject, IsOptional, IsString,
  IsUUID, MaxLength, Min, ValidateNested,
} from 'class-validator';
import { ChannelKindENUM, ConversationRoleENUM, PrincipalTypeENUM } from '../shared/enums/conversation.enum.js';

export class NewConversationMessageDTO {
  @ApiProperty({ enum: ConversationRoleENUM }) @IsEnum(ConversationRoleENUM) role!: ConversationRoleENUM;
  @ApiProperty() @IsString() @MaxLength(100_000) text!: string;
  @ApiPropertyOptional() @IsOptional() @IsString() senderName?: string;
  @ApiPropertyOptional() @IsOptional() @IsString() senderPrincipalId?: string;
  @ApiPropertyOptional({ enum: PrincipalTypeENUM }) @IsOptional() @IsEnum(PrincipalTypeENUM) senderPrincipalType?: PrincipalTypeENUM;
  @ApiPropertyOptional({ type: 'array', items: { type: 'object' } }) @IsOptional() @IsArray() contentBlocks?: Record<string, unknown>[];
}

export class ConversationWindowRequestDTO {
  @ApiProperty() @IsString() sessionId!: string;
  @ApiProperty({ format: 'uuid' }) @IsUUID() flowId!: string;
  // Mandatory run-binding (SVC-ARCH-002 / SVC-SEC-003): svc resolves the org from
  // this run row and rejects when the supplied flowId does not belong to the run's
  // org, so a worker executing org A's run cannot read org B's window by supplying
  // org B's flowId. Mirrors ConversationAppendRequestDTO.flowRunId.
  @ApiProperty({ format: 'uuid' }) @IsUUID() flowRunId!: string;
  @ApiProperty() @IsInt() @Min(1) n!: number;
  @ApiProperty({ enum: ['ASC', 'DESC'] }) @IsIn(['ASC', 'DESC']) order!: 'ASC' | 'DESC';
}

export class ConversationAppendRequestDTO {
  @ApiProperty() @IsString() sessionId!: string;
  @ApiProperty({ format: 'uuid' }) @IsUUID() flowId!: string;
  @ApiProperty({ format: 'uuid' }) @IsUUID() flowRunId!: string;
  @ApiProperty({ enum: ChannelKindENUM }) @IsEnum(ChannelKindENUM) channelKind!: ChannelKindENUM;
  @ApiProperty({ type: 'object', additionalProperties: true }) @IsObject() channelRef!: Record<string, unknown>;
  @ApiProperty({ type: [NewConversationMessageDTO] })
  @IsArray() @ArrayMaxSize(8) @ValidateNested({ each: true }) @Type(() => NewConversationMessageDTO)
  messages!: NewConversationMessageDTO[];
}

export class ConversationSummaryRequestDTO {
  @ApiProperty({ format: 'uuid' }) @IsUUID() conversationId!: string;
  // Mandatory run-binding (SVC-ARCH-002 / SVC-SEC-003): svc resolves the org from
  // this run row and rejects when the supplied conversationId does not belong to the
  // run's org, so a worker executing org A's run cannot overwrite org B's summary.
  @ApiProperty({ format: 'uuid' }) @IsUUID() flowRunId!: string;
  @ApiProperty() @IsString() @MaxLength(100_000) summary!: string;
  @ApiProperty() @IsInt() @Min(0) summarizedThroughSeq!: number;
}

// Response shapes (plain interfaces — returned, not validated)
export interface StoredMessageWireDTO {
  seq: number;
  role: ConversationRoleENUM;
  senderName: string | null;
  senderPrincipalId: string | null;
  text: string;
  contentBlocks: Record<string, unknown>[] | null;
}
export interface ConversationWindowResponseDTO {
  conversationId: string;
  summary: string | null;
  summarizedThroughSeq: number;
  messages: StoredMessageWireDTO[];
  hasMore: boolean;
}
export interface ConversationAppendResponseDTO {
  conversationId: string;
  appendedSeqs: number[];
}
