import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsEnum,
  IsIn,
  IsInt,
  IsOptional,
  IsString,
  Length,
  Matches,
  Max,
  Min,
} from 'class-validator';
import {
  ConsentAckModeENUM,
  ConsentFeatureKeyENUM,
  ConsentFrequencyENUM,
  ConsentGateTypeENUM,
} from '../shared/enums/consent.enum.js';
import { RoleENUM } from '../shared/enums/role.enum.js';

const ORG_ROLES = [RoleENUM.VIEWER, RoleENUM.MEMBER, RoleENUM.OPERATOR, RoleENUM.ADMIN, RoleENUM.OWNER];

export class CreateConsentNoticeDTO {
  @ApiProperty({ description: 'Stable unique slug.', example: 'community-templates-disclaimer' })
  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, { message: 'key must be a kebab-case slug' })
  @Length(3, 128)
  key!: string;

  @ApiProperty({ maxLength: 255 })
  @IsString()
  @Length(1, 255)
  title!: string;

  @ApiProperty({ description: 'Markdown body.' })
  @IsString()
  @Length(1, 65536)
  body!: string;

  @ApiProperty({ enum: ConsentGateTypeENUM, enumName: 'ConsentGateTypeENUM' })
  @IsEnum(ConsentGateTypeENUM)
  gateType!: ConsentGateTypeENUM;

  @ApiPropertyOptional({ enum: ConsentFeatureKeyENUM, enumName: 'ConsentFeatureKeyENUM' })
  @IsOptional()
  @IsEnum(ConsentFeatureKeyENUM)
  featureKey?: ConsentFeatureKeyENUM;

  @ApiProperty({ enum: ConsentAckModeENUM, enumName: 'ConsentAckModeENUM' })
  @IsEnum(ConsentAckModeENUM)
  ackMode!: ConsentAckModeENUM;

  @ApiPropertyOptional({ description: 'ORG mode: minimum org role that may sign.', enum: RoleENUM })
  @IsOptional()
  @IsIn(ORG_ROLES)
  minAckRole?: RoleENUM;

  @ApiProperty({ description: 'Org roles bound. Empty = all org roles.', enum: RoleENUM, isArray: true })
  @IsArray()
  @ArrayUnique()
  @IsIn(ORG_ROLES, { each: true })
  targetRoles!: RoleENUM[];

  @ApiProperty({ enum: ConsentFrequencyENUM, enumName: 'ConsentFrequencyENUM' })
  @IsEnum(ConsentFrequencyENUM)
  frequency!: ConsentFrequencyENUM;

  @ApiPropertyOptional({ description: 'EVERY_TIME server-side max ack age (hours).', default: 24, minimum: 1, maximum: 8760 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(8760)
  everyTimeTtlHours?: number;
}

export class UpdateConsentNoticeDTO {
  @ApiPropertyOptional({ maxLength: 255 })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  title?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @Length(1, 65536)
  body?: string;

  @ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentGateTypeENUM })
  @IsOptional()
  @IsEnum(ConsentGateTypeENUM)
  gateType?: ConsentGateTypeENUM;

  @ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentFeatureKeyENUM, nullable: true })
  @IsOptional()
  @IsEnum(ConsentFeatureKeyENUM)
  featureKey?: ConsentFeatureKeyENUM | null;

  @ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentAckModeENUM })
  @IsOptional()
  @IsEnum(ConsentAckModeENUM)
  ackMode?: ConsentAckModeENUM;

  @ApiPropertyOptional({ enum: RoleENUM, nullable: true })
  @IsOptional()
  @IsIn(ORG_ROLES)
  minAckRole?: RoleENUM | null;

  @ApiPropertyOptional({ enum: RoleENUM, isArray: true })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsIn(ORG_ROLES, { each: true })
  targetRoles?: RoleENUM[];

  @ApiPropertyOptional({ description: 'Only editable while DRAFT.', enum: ConsentFrequencyENUM })
  @IsOptional()
  @IsEnum(ConsentFrequencyENUM)
  frequency?: ConsentFrequencyENUM;

  @ApiPropertyOptional({ minimum: 1, maximum: 8760 })
  @IsOptional()
  @IsInt()
  @Min(1)
  @Max(8760)
  everyTimeTtlHours?: number;
}

export class AcknowledgeConsentDTO {
  @ApiProperty({ description: 'Version being acknowledged; must equal the current notice version (409 on mismatch).' })
  @IsInt()
  @Min(1)
  noticeVersion!: number;
}

/** Response shape for GET /organizations/:orgId/consent/pending. */
export class PendingConsentNoticeDTO {
  @ApiProperty({ type: String, format: 'uuid' }) noticeId!: string;
  @ApiProperty() key!: string;
  @ApiProperty() title!: string;
  @ApiProperty({ description: 'Markdown.' }) body!: string;
  @ApiProperty() version!: number;
  @ApiProperty({ enum: ConsentGateTypeENUM, enumName: 'ConsentGateTypeENUM' }) gateType!: ConsentGateTypeENUM;
  @ApiPropertyOptional({ enum: ConsentFeatureKeyENUM, enumName: 'ConsentFeatureKeyENUM', nullable: true })
  featureKey!: ConsentFeatureKeyENUM | null;
  @ApiPropertyOptional({ description: 'ORG mode: minimum org role that may sign. Null for PER_USER.', enum: RoleENUM, enumName: 'RoleENUM', nullable: true })
  minAckRole!: RoleENUM | null;
  @ApiProperty({ enum: ConsentAckModeENUM, enumName: 'ConsentAckModeENUM' }) ackMode!: ConsentAckModeENUM;
  @ApiProperty({ enum: ConsentFrequencyENUM, enumName: 'ConsentFrequencyENUM' }) frequency!: ConsentFrequencyENUM;
  @ApiProperty({ description: 'Whether THIS caller may sign (always true for PER_USER; role-dependent for ORG).' })
  @IsBoolean()
  canSign!: boolean;
  @ApiProperty({
    description:
      'True when the server-side gate is currently satisfied. EVERY_TIME feature notices are returned even when satisfied — the client re-prompts on every feature entry.',
  })
  @IsBoolean()
  satisfied!: boolean;
}
