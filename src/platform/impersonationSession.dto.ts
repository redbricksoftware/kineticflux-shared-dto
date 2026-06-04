import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsUUID, Length } from 'class-validator';
import type { ImpersonationEndReason } from './impersonationSession.entity.js';

export class StartImpersonationBodyDTO {
  @ApiProperty({ description: 'User to impersonate.', type: String, format: 'uuid' })
  @IsUUID()
  targetUserId!: string;

  @ApiProperty({ description: 'Organization context (target user must have an active membership in it).', type: String, format: 'uuid' })
  @IsUUID()
  targetOrgId!: string;

  @ApiProperty({ description: 'Reason for impersonating (10-500 chars).', type: String, minLength: 10, maxLength: 500 })
  @IsString()
  @Length(10, 500)
  reason!: string;
}

export class ImpersonationSessionDTO {
  @ApiProperty({ type: String, format: 'uuid' }) id!: string;
  @ApiProperty({ type: String, format: 'uuid' }) adminUserId!: string;
  @ApiProperty({ type: String, format: 'uuid' }) targetUserId!: string;
  @ApiProperty({ type: String, format: 'uuid' }) targetOrgId!: string;
  @ApiProperty({ type: String }) reason!: string;
  @ApiProperty({ type: String, format: 'date-time' }) startedAt!: string;
  @ApiProperty({ type: String, format: 'date-time' }) expiresAt!: string;
  @ApiProperty({ type: String, format: 'date-time' }) lastActivityAt!: string;
  @ApiPropertyOptional({ type: String, format: 'date-time', nullable: true }) endedAt!: string | null;
  @ApiPropertyOptional({ type: String, nullable: true }) endReason!: ImpersonationEndReason | null;
}

export class ImpersonationActorContextDTO {
  @ApiProperty({ type: String }) emailOrUserName!: string;
  @ApiProperty({ type: String }) name!: string;
}

export class ImpersonationOrgContextDTO {
  @ApiProperty({ type: String }) name!: string;
  @ApiPropertyOptional({ type: String, nullable: true }) externalOrgId!: string | null;
}

export class ImpersonationCurrentDTO {
  @ApiProperty({ type: ImpersonationSessionDTO }) session!: ImpersonationSessionDTO;
  @ApiProperty({ type: ImpersonationActorContextDTO }) targetUser!: ImpersonationActorContextDTO;
  @ApiProperty({ type: ImpersonationOrgContextDTO }) targetOrg!: ImpersonationOrgContextDTO;
}

export class ImpersonationHistoryRowDTO {
  @ApiProperty({ type: ImpersonationSessionDTO }) session!: ImpersonationSessionDTO;
  @ApiProperty({ type: ImpersonationActorContextDTO }) admin!: ImpersonationActorContextDTO;
  @ApiProperty({ type: ImpersonationActorContextDTO }) targetUser!: ImpersonationActorContextDTO;
  @ApiProperty({ type: ImpersonationOrgContextDTO }) targetOrg!: ImpersonationOrgContextDTO;
  @ApiProperty({ type: Number, description: 'Count of elevation rows for this session.' }) elevationCount!: number;
}

export class ImpersonationHistoryListDTO {
  @ApiProperty({ type: [ImpersonationHistoryRowDTO] }) items!: ImpersonationHistoryRowDTO[];
  @ApiProperty({ type: String, nullable: true }) nextCursor!: string | null;
}
