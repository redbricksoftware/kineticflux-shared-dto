import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, JoinColumn, ManyToOne, Relation, RelationId } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators';
import { StandardFields } from '../shared/models/standardField.entity';
import { User } from './user.entity';

@Entity('refresh_token_sessions')
export class RefreshTokenSession {
  @ApiProperty({
    description: 'Stable UUID for this refresh-token session.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  refreshTokenSessionId: string;

  // Sensitive — never serialized in responses.
  @ApiHideProperty()
  @Column({ nullable: false })
  refreshTokenHash: string;

  @ApiProperty({
    description: 'Client platform identifier ("web", "ios", "android", etc.).',
    example: 'web',
    type: String,
  })
  @Column({ type: 'varchar', length: 16, nullable: false, default: 'web' })
  platform: string;

  @ApiPropertyOptional({
    description: 'Free-form device/user-agent description, capped at 512 chars.',
    example: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Chrome/124',
    type: String,
  })
  @Column({ type: 'varchar', length: 512, nullable: true })
  deviceInfo?: string;

  @ApiProperty({
    description: 'Last time this session was used to refresh an access token.',
    example: '2026-05-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamp', nullable: false, default: () => 'CURRENT_TIMESTAMP' })
  lastUsed: Date;

  @ApiProperty({
    description: 'When this session expires and must re-authenticate.',
    example: '2026-06-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
  })
  @Column({ type: 'timestamp', nullable: false })
  expiresAt: Date;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user: Relation<User>;

  @ApiProperty({
    description: 'UUID of the user who owns this session.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @RelationId((thisEntity: RefreshTokenSession) => thisEntity.user)
  userId: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
