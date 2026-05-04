import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Relation, RelationId } from 'typeorm';
import { StandardFields } from '../shared/models/standardField.entity';
import { User } from './user.entity';

@Entity('refresh_token_sessions')
export class RefreshTokenSession {
  @PrimaryGeneratedColumn('uuid')
  refreshTokenSessionId: string;

  @Column({ nullable: false })
  refreshTokenHash: string;

  @Column({ type: 'varchar', length: 16, nullable: false, default: 'web' })
  platform: string;

  @Column({ type: 'varchar', length: 512, nullable: true })
  deviceInfo?: string;

  @Column({ type: 'timestamp', nullable: false, default: () => 'CURRENT_TIMESTAMP' })
  lastUsed: Date;

  @Column({ type: 'timestamp', nullable: false })
  expiresAt: Date;

  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'userId', referencedColumnName: 'userId' })
  user: Relation<User>;

  @RelationId((thisEntity: RefreshTokenSession) => thisEntity.user)
  userId: string;

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
