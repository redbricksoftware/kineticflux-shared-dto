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

/** '203.0.113.5' -> '203.0.113.5/32', '2001:db8::1' -> '2001:db8::1/128'; CIDRs are unchanged. */
function withHostPrefixes(entries: string[] | null): string[] | null {
  return entries?.map((entry) => (entry.includes('/') ? entry : `${entry}/${entry.includes(':') ? 128 : 32}`)) ?? null;
}

@Entity('agents')
// L17: no standalone @Index on organizationId — the composite
// (organizationId, status) below serves org-only lookups via its leftmost prefix.
@Index(['organizationId', 'status'])
@Index(['status'])
export class Agent {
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

  // The public half of the agent's own key (Ed25519, base64url). Without one the
  // agent gets no saved secrets. The API shows its fingerprint instead.
  @Column({ type: 'text', nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  publicKey?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  @ApiPropertyOptional()
  publicKeyEnrolledAt?: Date | null;

  /**
   * Whether the key that comes with the registration counts: the registration token was
   * made by somebody who manages secrets. (svc-998-01)
   */
  @Column({ type: 'boolean', default: false })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  registrationBringsKey?: boolean;

  /** Hash of the one-time code with which an agent that is registered already enrols its key. */
  @Column({ type: 'text', nullable: true })
  @Exclude({ toPlainOnly: true })
  @ApiHideProperty()
  enrolmentCodeHash?: string | null;

  @Column({ type: 'timestamptz', nullable: true })
  enrolmentCodeExpiresAt?: Date | null;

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
  // network containment ops (<<=) for egress allowlist checks. Postgres prints a
  // single-host inet without its netmask, so the transformer restores it: every
  // entry reads back as the CIDR the DTO accepted.
  @Column({ type: 'inet', array: true, nullable: true, transformer: { to: (value) => value, from: withHostPrefixes } })
  @ApiPropertyOptional({ type: [String] })
  egressIpAllowlist?: string[] | null;

  // Bearer-token lookup index. Populated at token issuance by svc
  // (Lane S `deriveLookupKey`) so the auth path can find the matching agent
  // row by an indexed equality predicate instead of an O(N) argon2 scan over
  // every active agent. This is a token *prefix* / HMAC index, NOT the token
  // hash. shared-dto-19: it now carries @Exclude({ toPlainOnly: true }) to match
  // registrationTokenHash / sessionTokenHash — even though it's a derived index
  // and not the hash itself, keeping it out of serialized output is the safe
  // default and removes the inconsistency with the other hidden token fields.
  // @ApiHideProperty keeps it off the Swagger surface. Migration owner: Lane S
  // MIG-5 (CREATE INDEX CONCURRENTLY ix_agents_token_lookup ... WHERE status='ACTIVE').
  @Column({ type: 'text', nullable: true })
  @Index()
  @ApiHideProperty()
  @Exclude({ toPlainOnly: true })
  tokenLookupKey?: string | null;

  // shared-dto-7: Agent now uses the embedded StandardFields pattern
  // (`@Column(() => StandardFields, { prefix: false })`) like every other
  // entity, instead of `extends StandardFields`. With `prefix: false` the
  // audit columns (deletedDate, createdDate, updatedDate) and the
  // `modifiedByUserId` FK land FLAT on the `agents` table — the column layout
  // is identical to the prior `extends` shape, so this is a no-op at the DB
  // level (no migration needed). Consumers must now reach the audit fields via
  // `agent.standardFields.createdDate` (was `agent.createdDate`).
  @Column(() => StandardFields, { prefix: false })
  @ApiProperty({ type: () => StandardFields })
  standardFields!: StandardFields;
}
