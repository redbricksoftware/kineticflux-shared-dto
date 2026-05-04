import { Column, Entity, Generated, Index, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { RoleMembership } from './roleMembership.entity';
import { StandardFields } from '../shared/models/standardField.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  userId: string;

  @Index()
  @Column({ nullable: false })
  emailOrUserName: string;

  @Column({ nullable: false })
  name: string;

  @Column({ nullable: true })
  hashedPassword?: string;

  @Column({ nullable: false })
  @Generated('uuid')
  verificationCode: string;

  @Column({ type: 'timestamp', nullable: true })
  verificationCodeExpiry?: Date;

  @Column({ type: 'boolean', nullable: false, default: false })
  userVerified: boolean;

  @Column({ nullable: true })
  googleUserId?: string;

  @Column({ nullable: true })
  appleUserId?: string;

  @Column({ nullable: true })
  facebookUserId?: string;

  @Column({ type: 'int', nullable: false, default: 0 })
  tokenVersion: number;

  @Column({ type: 'text', nullable: true })
  passwordResetCodeHash?: string | null;

  @Column({ type: 'timestamp', nullable: true })
  passwordResetCodeExpiresAt?: Date | null;

  @Column({ type: 'varchar', length: 5, nullable: true })
  preferredLanguage?: string;

  @Column({ type: 'varchar', length: 16, nullable: true })
  preferredTheme?: string;

  @Column({ type: 'jsonb', nullable: true })
  notificationPreferences?: Record<string, unknown>;

  @Column({ type: 'boolean', default: true })
  isAccountActive: boolean;

  @OneToMany(() => RoleMembership, (entity) => entity.user)
  roleMemberships: RoleMembership[];

  @Column(() => StandardFields, { prefix: false })
  standardFields: StandardFields;
}
