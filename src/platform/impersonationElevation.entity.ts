import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';

export type ImpersonationElevationOutcome = 'allowed' | 'denied';

@Entity('impersonation_elevations')
@Index('idx_imp_elev_session_requested', ['sessionId', 'requestedAt'])
export class ImpersonationElevation {
  @ApiProperty({ type: String, format: 'uuid' })
  @PrimaryUuidV7Column()
  id!: string;

  @ApiProperty({ description: 'FK to impersonation_sessions.id.', type: String, format: 'uuid' })
  @Column({ type: 'uuid' })
  sessionId!: string;

  @ApiProperty({ description: 'When the elevation was requested (pre-handler).', type: String, format: 'date-time' })
  @Column({ type: 'timestamptz' })
  requestedAt!: Date;

  @ApiProperty({ description: 'HTTP method of the elevated request.', type: String })
  @Column({ type: 'varchar', length: 8 })
  method!: string;

  @ApiProperty({ description: 'Canonicalized route template (e.g. /organizations/:orgId/flows/:flowId).', type: String })
  @Column({ type: 'varchar', length: 256 })
  route!: string;

  @ApiPropertyOptional({ description: 'Resolved route params for the request.', type: Object, nullable: true })
  @Column({ type: 'jsonb', nullable: true })
  routeParams!: Record<string, string> | null;

  @ApiProperty({ description: 'Reason captured for this specific write.', type: String })
  @Column({ type: 'text' })
  reason!: string;

  @ApiProperty({ description: "Outcome: 'allowed' (handler reached) or 'denied' (validation failed before handler).", type: String })
  @Column({ type: 'varchar', length: 16 })
  outcome!: ImpersonationElevationOutcome;
}
