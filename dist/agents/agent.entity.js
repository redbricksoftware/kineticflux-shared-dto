var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BeforeInsert, Column, Entity, Index, JoinColumn, ManyToOne, } from 'typeorm';
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Exclude } from 'class-transformer';
import { Organization } from '../auth/organization.entity.js';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { AgentStatusENUM } from '../shared/enums/agent-status.enum.js';
import { uuidv7 } from '../shared/uuid.js';
/** '203.0.113.5' -> '203.0.113.5/32', '2001:db8::1' -> '2001:db8::1/128'; CIDRs are unchanged. */
function withHostPrefixes(entries) {
    return entries?.map((entry) => (entry.includes('/') ? entry : `${entry}/${entry.includes(':') ? 128 : 32}`)) ?? null;
}
let Agent = class Agent {
    agentId;
    ensureAgentId() {
        if (!this.agentId) {
            this.agentId = uuidv7();
        }
    }
    organizationId;
    organization;
    name;
    description;
    status;
    registrationTokenHash;
    registrationTokenExpiresAt;
    sessionTokenHash;
    // The public half of the agent's own key (Ed25519, base64url). Without one the
    // agent gets no saved secrets. The API shows its fingerprint instead.
    publicKey;
    publicKeyEnrolledAt;
    /**
     * Whether the key that comes with the registration counts: the registration token was
     * made by somebody who manages secrets. (svc-998-01)
     */
    registrationBringsKey;
    /** Hash of the one-time code with which an agent that is registered already enrols its key. */
    enrolmentCodeHash;
    enrolmentCodeExpiresAt;
    lastConnectedAt;
    // N1: inet (was text) — compact + validated; matches secret_access_logs.ipAddress.
    lastConnectedFromIp;
    lastDisconnectedAt;
    runsMaxConcurrent;
    // N1: inet[] (was text[]) — validates each entry as a host/CIDR and enables
    // network containment ops (<<=) for egress allowlist checks. Postgres prints a
    // single-host inet without its netmask, so the transformer restores it: every
    // entry reads back as the CIDR the DTO accepted.
    egressIpAllowlist;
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
    tokenLookupKey;
    // shared-dto-7: Agent now uses the embedded StandardFields pattern
    // (`@Column(() => StandardFields, { prefix: false })`) like every other
    // entity, instead of `extends StandardFields`. With `prefix: false` the
    // audit columns (deletedDate, createdDate, updatedDate) and the
    // `modifiedByUserId` FK land FLAT on the `agents` table — the column layout
    // is identical to the prior `extends` shape, so this is a no-op at the DB
    // level (no migration needed). Consumers must now reach the audit fields via
    // `agent.standardFields.createdDate` (was `agent.createdDate`).
    standardFields;
};
__decorate([
    PrimaryUuidV7Column(),
    ApiProperty(),
    __metadata("design:type", String)
], Agent.prototype, "agentId", void 0);
__decorate([
    BeforeInsert(),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], Agent.prototype, "ensureAgentId", null);
__decorate([
    Column({ type: 'uuid' }),
    ApiProperty(),
    __metadata("design:type", String)
], Agent.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { onDelete: 'CASCADE' }),
    JoinColumn({ name: 'organizationId' }),
    __metadata("design:type", Object)
], Agent.prototype, "organization", void 0);
__decorate([
    Column({ type: 'text' }),
    ApiProperty(),
    __metadata("design:type", String)
], Agent.prototype, "name", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], Agent.prototype, "description", void 0);
__decorate([
    Column({ type: 'enum', enum: AgentStatusENUM, enumName: 'agent_status_enum' }),
    ApiProperty({ enum: AgentStatusENUM, enumName: 'AgentStatusENUM' }),
    __metadata("design:type", String)
], Agent.prototype, "status", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Object)
], Agent.prototype, "registrationTokenHash", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Agent.prototype, "registrationTokenExpiresAt", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Object)
], Agent.prototype, "sessionTokenHash", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Object)
], Agent.prototype, "publicKey", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], Agent.prototype, "publicKeyEnrolledAt", void 0);
__decorate([
    Column({ type: 'boolean', default: false }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Boolean)
], Agent.prototype, "registrationBringsKey", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    __metadata("design:type", Object)
], Agent.prototype, "enrolmentCodeHash", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Agent.prototype, "enrolmentCodeExpiresAt", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], Agent.prototype, "lastConnectedAt", void 0);
__decorate([
    Column({ type: 'inet', nullable: true }),
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], Agent.prototype, "lastConnectedFromIp", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    ApiPropertyOptional(),
    __metadata("design:type", Object)
], Agent.prototype, "lastDisconnectedAt", void 0);
__decorate([
    Column({ type: 'int', default: 5 }),
    ApiProperty(),
    __metadata("design:type", Number)
], Agent.prototype, "runsMaxConcurrent", void 0);
__decorate([
    Column({ type: 'inet', array: true, nullable: true, transformer: { to: (value) => value, from: withHostPrefixes } }),
    ApiPropertyOptional({ type: [String] }),
    __metadata("design:type", Object)
], Agent.prototype, "egressIpAllowlist", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    Index(),
    ApiHideProperty(),
    Exclude({ toPlainOnly: true }),
    __metadata("design:type", Object)
], Agent.prototype, "tokenLookupKey", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    ApiProperty({ type: () => StandardFields }),
    __metadata("design:type", StandardFields)
], Agent.prototype, "standardFields", void 0);
Agent = __decorate([
    Entity('agents')
    // L17: no standalone @Index on organizationId — the composite
    // (organizationId, status) below serves org-only lookups via its leftmost prefix.
    ,
    Index(['organizationId', 'status']),
    Index(['status'])
], Agent);
export { Agent };
