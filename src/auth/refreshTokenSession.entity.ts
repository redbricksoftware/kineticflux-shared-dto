import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Column, Entity, Index, JoinColumn, ManyToOne, Relation } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { User } from './user.entity.js';

@Entity('refresh_token_sessions')
export class RefreshTokenSession {
  @ApiProperty({
    description: 'Stable UUID for this refresh-token session.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @PrimaryUuidV7Column()
  refreshTokenSessionId!: string;

  // Indexed sha256(jti) digest — never serialized in responses. Replaces the
  // previous bcrypt(jti) column which forced refresh validation into an
  // O(N×bcrypt) loop over every session for the user (60s+ on a hot test DB).
  // sha256 is one-way + collision-free for the JTI's 122 bits of entropy, so
  // the security property is preserved: even with the DB dumped, the JTI
  // cannot be recovered to forge a refresh-token cookie.
  @ApiHideProperty()
  @Index({ unique: true })
  @Column({ type: 'varchar', length: 64, nullable: false })
  jtiSha256!: string;

  @ApiProperty({
    description: 'Client platform identifier ("web", "ios", "android", etc.).',
    example: 'web',
    type: String,
  })
  @Column({ type: 'varchar', length: 16, nullable: false, default: 'web' })
  platform!: string;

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
  @Column({ type: 'timestamptz', nullable: false, default: () => 'CURRENT_TIMESTAMP' })
  lastUsed!: Date;

  @ApiProperty({
    description: 'When this session expires and must re-authenticate.',
    example: '2026-06-09T12:34:56.789Z',
    type: String,
    format: 'date-time',
  })
  // M2: backs the expiry reaper (DELETE WHERE expiresAt < now()); without it the
  // sweep seq-scans every live session row.
  @Index('idx_refresh_token_sessions_expires_at')
  @Column({ type: 'timestamptz', nullable: false })
  expiresAt!: Date;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user!: Relation<User>;

  // M16: a real, writable @Column (was a read-only @RelationId). The physical
  // `userId` FK column is the same one the @JoinColumn above binds to, so this
  // is ORM-metadata-only — no DDL change. Mirrors the RolePermission house
  // pattern and lets the auth service set/filter userId directly.
  @ApiProperty({
    description: 'UUID of the user who owns this session.',
    example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
    type: String,
    format: 'uuid',
  })
  @Index('idx_refresh_token_sessions_user_id')
  @Column({ type: 'uuid', nullable: false })
  userId!: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields!: StandardFields;
}
