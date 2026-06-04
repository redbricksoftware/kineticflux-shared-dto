import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import type { ImpersonationElevationOutcome } from './impersonationElevation.entity.js';

export class ImpersonationElevationDTO {
  @ApiProperty({ type: String, format: 'uuid' }) id!: string;
  @ApiProperty({ type: String, format: 'uuid' }) sessionId!: string;
  @ApiProperty({ type: String, format: 'date-time' }) requestedAt!: string;
  @ApiProperty({ type: String }) method!: string;
  @ApiProperty({ type: String }) route!: string;
  @ApiPropertyOptional({ type: Object, nullable: true }) routeParams!: Record<string, string> | null;
  @ApiProperty({ type: String }) reason!: string;
  @ApiProperty({ type: String }) outcome!: ImpersonationElevationOutcome;
}

export class ImpersonationSessionDetailDTO {
  @ApiProperty({ type: Object, description: 'See ImpersonationSessionDTO + joined context.' }) session: unknown;
  @ApiProperty({ type: [ImpersonationElevationDTO] }) elevations!: ImpersonationElevationDTO[];
}
