import { ApiProperty } from '@nestjs/swagger';

export interface PlatformEventLogActorContext {
  email: string;
  fullName: string;
}

export interface PlatformEventLogOrgContext {
  name: string;
  externalOrgId: string | null;
}

export class PlatformEventLogDTO {
  @ApiProperty({ type: String, format: 'uuid' }) id!: string;
  @ApiProperty({ type: String, format: 'date-time' }) occurredAt!: string;
  @ApiProperty({ type: String }) eventName!: string;
  @ApiProperty({ type: String, nullable: true }) organizationId!: string | null;
  @ApiProperty({ type: Object, nullable: true }) organization!: PlatformEventLogOrgContext | null;
  @ApiProperty({ type: String, nullable: true }) actorUserId!: string | null;
  @ApiProperty({ type: Object, nullable: true }) actor!: PlatformEventLogActorContext | null;
  @ApiProperty({ enum: ['redacted', 'unredacted_safe', 'dropped'] })
  redactionStatus!: 'redacted' | 'unredacted_safe' | 'dropped';
  @ApiProperty({ type: Object }) payload!: Record<string, unknown>;
  @ApiProperty({ type: String, nullable: true }) impersonationSessionId!: string | null;
}

export class PlatformEventLogListDTO {
  @ApiProperty({ type: [PlatformEventLogDTO] }) items!: PlatformEventLogDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}
