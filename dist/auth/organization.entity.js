var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ApiProperty } from '@nestjs/swagger';
import { Column, Entity, Index } from 'typeorm';
import { PrimaryUuidV7Column } from '../shared/decorators/index.js';
import { RunPriorityTierENUM } from '../shared/enums/flowRun.enum.js';
import { AssistModeENUM } from '../shared/enums/assistMode.enum.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
let Organization = class Organization {
    organizationId;
    name;
    slug;
    isActive;
    externalOrgId;
    runsMaxConcurrent;
    runsMinScheduleIntervalSeconds;
    runsPriorityTier;
    assistMode;
    /**
     * SVC-SEC-094 — org policy: when true, a user's personal BYO Assist config is
     * ignored and every Assist turn resolves against the org (or platform) key.
     *
     * Assist resolution is user→org→platform by design, and that user-first
     * precedence is deliberate. The gap it left is that `assistMode = DISABLED`
     * was the ONLY org-level override: any FLOW_EDIT user could save a keyless
     * Ollama config pointing at a host of their choosing and it would win
     * unconditionally for any non-DISABLED org — routing that org's flow/graph
     * context to a user-controlled endpoint and off the org's model governance
     * and cost metering. The only remedy was to disable Assist for everyone.
     *
     * This flag is the missing middle: keep Assist on, force it onto the org's
     * own key. It lives on `Organization` rather than on `AssistOrgConfig`
     * (alongside `assistMode`, for the same reason) because the policy must be
     * expressible for orgs that have NO `assist_org_configs` row — that table's
     * `provider`/`modelId` are NOT NULL, so a PLATFORM_KEY org cannot hold one.
     *
     * Default false = today's behaviour, so the column needs no backfill.
     */
    assistDisallowUserByoKey;
    /** Whether saved secrets are sent to this organization's on-prem agents. Each secret must be allowed on agents too. */
    agentSecretsEnabled;
    /**
     * Email addresses notified when any flow in this org fails.
     *
     * Effective recipient list for the future notifier is:
     *   uniqByLowercase([...org.flowFailureContacts, flow.flowFailureContact].filter(Boolean))
     *
     * Append-not-replace: a flow's per-flow contact augments this list; it does NOT silence it.
     * Email delivery itself is deferred (Phase 3 of the alerts spec).
     */
    flowFailureContacts;
    standardFields;
};
__decorate([
    ApiProperty({
        description: 'Stable UUID for this organization (tenant boundary).',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], Organization.prototype, "organizationId", void 0);
__decorate([
    ApiProperty({
        description: 'Display name shown in the UI.',
        example: 'Acme Inc.',
        type: String,
    }),
    Column({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "name", void 0);
__decorate([
    ApiProperty({
        description: 'URL-safe slug, unique across all organizations. Lowercase letters, digits, hyphens.',
        example: 'acme-inc',
        type: String,
    }),
    Index({ unique: true }),
    Column({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "slug", void 0);
__decorate([
    ApiProperty({
        description: 'Whether the organization is active. An inactive one starts no runs; its members can still sign in, and runs in progress finish.',
        example: true,
        type: Boolean,
    }),
    Column({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Organization.prototype, "isActive", void 0);
__decorate([
    ApiProperty({
        description: 'Optional identifier linking this organization to a record in an external system (CRM, ticketing, professional-services tracking). Free-form, up to 128 characters.',
        example: 'ACME-001',
        type: String,
        required: false,
        nullable: true,
    }),
    Column({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], Organization.prototype, "externalOrgId", void 0);
__decorate([
    ApiProperty({
        description: 'Maximum concurrent flow runs allowed for this organization.',
        example: 5,
        type: Number,
    }),
    Column({ type: 'int', nullable: false, default: 5 }),
    __metadata("design:type", Number)
], Organization.prototype, "runsMaxConcurrent", void 0);
__decorate([
    ApiProperty({ description: "Minimum allowed interval (seconds) between scheduled flow runs for this org. Platform-admin controlled. Default 900 (15 min).", example: 900, type: Number }),
    Column({ type: 'int', nullable: false, default: 900 }),
    __metadata("design:type", Number)
], Organization.prototype, "runsMinScheduleIntervalSeconds", void 0);
__decorate([
    ApiProperty({
        enum: RunPriorityTierENUM,
        enumName: 'RunPriorityTierENUM',
        description: 'Priority tier used by the runner queue scheduler.',
    })
    // M3: share the single PG enum type `run_priority_tier_enum` with
    // flow_runs.priorityTier (same TS enum). Without enumName TypeORM mints a second
    // per-table type (organizations_runsprioritytier_enum) that must be ALTER TYPE'd
    // in lockstep and silently drifts.
    ,
    Column({ type: 'enum', enum: RunPriorityTierENUM, enumName: 'run_priority_tier_enum', nullable: false, default: RunPriorityTierENUM.DEFAULT }),
    __metadata("design:type", String)
], Organization.prototype, "runsPriorityTier", void 0);
__decorate([
    ApiProperty({
        enum: AssistModeENUM,
        enumName: 'AssistModeENUM',
        description: 'Which Assist credentials this org uses (PLATFORM_KEY = shared platform key, BYOK = customer-supplied).',
    })
    // M3: explicit shared enumName (was auto-named per-table).
    ,
    Column({ type: 'enum', enum: AssistModeENUM, enumName: 'assist_mode_enum', nullable: false, default: AssistModeENUM.PLATFORM_KEY }),
    __metadata("design:type", String)
], Organization.prototype, "assistMode", void 0);
__decorate([
    ApiProperty({
        description: 'When true, personal (user-level) BYO Assist keys are ignored for this org and Assist always resolves against the org/platform key.',
        example: false,
        type: Boolean,
        default: false,
    }),
    Column({ type: 'boolean', nullable: false, default: false }),
    __metadata("design:type", Boolean)
], Organization.prototype, "assistDisallowUserByoKey", void 0);
__decorate([
    ApiProperty({
        description: 'When true, flows that run on an on-prem agent can use the saved secrets that are allowed on agents.',
        example: false,
        type: Boolean,
        default: false,
    }),
    Column({ type: 'boolean', nullable: false, default: false }),
    __metadata("design:type", Boolean)
], Organization.prototype, "agentSecretsEnabled", void 0);
__decorate([
    ApiProperty({
        description: 'Emails notified when any flow in this org fails. Appended-to (not replaced by) a flow-level contact.',
        example: ['oncall@acme.com'],
        type: [String],
        default: [],
    }),
    Column({ type: 'text', array: true, nullable: false, default: () => "'{}'" }),
    __metadata("design:type", Array)
], Organization.prototype, "flowFailureContacts", void 0);
__decorate([
    Column(() => StandardFields, { prefix: false }),
    __metadata("design:type", StandardFields)
], Organization.prototype, "standardFields", void 0);
Organization = __decorate([
    Entity('organizations')
], Organization);
export { Organization };
