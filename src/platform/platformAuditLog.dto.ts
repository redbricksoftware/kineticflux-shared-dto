import { ApiProperty } from '@nestjs/swagger';
import type { PlatformAuditActorRole } from './platformAuditLog.entity.js';

export class PlatformAuditLogDTO {
  @ApiProperty({ type: String, format: 'uuid' })
  id!: string;

  @ApiProperty({ type: String, format: 'date-time' })
  createdAt!: string;

  @ApiProperty({ type: String, format: 'uuid' })
  actorUserId!: string;

  @ApiProperty({ enum: ['PLATFORM_ADMIN', 'SUPER_ADMIN', 'ORG_ADMIN'] })
  actorRole!: PlatformAuditActorRole;

  @ApiProperty({ type: String })
  action!: string;

  @ApiProperty({ type: String, format: 'uuid', nullable: true })
  targetOrgId!: string | null;

  @ApiProperty({ type: String, nullable: true })
  targetResourceType!: string | null;

  @ApiProperty({ type: String, nullable: true })
  targetResourceId!: string | null;

  @ApiProperty({ type: 'object', additionalProperties: true, nullable: true })
  metadata!: Record<string, unknown> | null;

  @ApiProperty({ description: 'Linked impersonation session, if any.', type: String, format: 'uuid', nullable: true })
  impersonationSessionId!: string | null;
}

export class PlatformAuditLogListDTO {
  @ApiProperty({ type: [PlatformAuditLogDTO] })
  items!: PlatformAuditLogDTO[];

  @ApiProperty({ type: String, nullable: true, description: 'Cursor for next page; null when no more results.' })
  nextCursor!: string | null;
}
