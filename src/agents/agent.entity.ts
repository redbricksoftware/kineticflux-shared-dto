import {
  BeforeInsert,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  Relation,
} from 'typeorm';
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { AgentStatusENUM } from '../shared/enums/agent-status.enum.js';
import { uuidv7 } from '../shared/uuid.js';

@Entity('agents')
// L17: no standalone @Index on organizationId — the composite
// (organizationId, status) below serves org-only lookups via its leftmost prefix.
@Index(['organizationId', 'status'])
@Index(['status'])
export class Agent extends StandardFields {
  @PrimaryUuidV7Column()
  @ApiProperty()
  agentId!: string;

  @BeforeInsert()
  ensureAgentId() {
    if (!this.agentId) {
      this.agentId = uuidv7();
    }
  }

  @Column({ type: 'uuid' })
  @ApiProperty()
  organizationId!: string;

  @ManyToOne(() => Organization, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'organizationId' })
  organization?: Relation<Organization>;

  @Column({ type: 'text' })
  @ApiProperty()
  name!: string;

  @Column({ type: 'text', nullable: true })
  @ApiPropertyOptional()
  description?: string | null;

  @Column({ type: 'enum', enum: AgentStatusENUM, enumName: 'agent_status_enum' })
  @ApiProperty({ enum: AgentStatusENUM, enumName: 'AgentStatusENUM' })
  status!: AgentStatusENUM;

  @Column({ type: 'text', nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  registrationTokenHash?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  registrationTokenExpiresAt?: Date | null;

  @Column({ type: 'text', nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  sessionTokenHash?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  @ApiPropertyOptional()
  lastConnectedAt?: Date | null;

  // N1: inet (was text) — compact + validated; matches secret_access_logs.ipAddress.
  @Column({ type: 'inet', nullable: true })
  @ApiPropertyOptional()
  lastConnectedFromIp?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  @ApiPropertyOptional()
  lastDisconnectedAt?: Date | null;

  @Column({ type: 'int', default: 5 })
  @ApiProperty()
  runsMaxConcurrent!: number;

  // N1: inet[] (was text[]) — validates each entry as a host/CIDR and enables
  // network containment ops (<<=) for egress allowlist checks.
  @Column({ type: 'inet', array: true, nullable: true })
  @ApiPropertyOptional({ type: [String] })
  egressIpAllowlist?: string[] | null;

  // Non-secret bearer-token lookup index. Populated at token issuance by svc
  // (Lane S `deriveLookupKey`) so the auth path can find the matching agent
  // row by an indexed equality predicate instead of an O(N) argon2 scan over
  // every active agent. This is a token *prefix* / HMAC index, NOT the token
  // hash, so it carries no @Exclude — but @ApiHideProperty keeps it out of the
  // Swagger surface. Migration owner: Lane S MIG-5
  // (CREATE INDEX CONCURRENTLY ix_agents_token_lookup ... WHERE status='ACTIVE').
  @Column({ type: 'text', nullable: true })
  @Index()
  @ApiHideProperty()
  tokenLookupKey?: string | null;
}
