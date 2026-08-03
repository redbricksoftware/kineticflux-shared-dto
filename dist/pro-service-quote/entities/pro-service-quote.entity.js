var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, UpdateDateColumn, } from 'typeorm';
import { Exclude } from 'class-transformer';
import { ApiHideProperty, ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Organization } from '../../auth/organization.entity.js';
import { User } from '../../auth/user.entity.js';
import { Flow } from '../../runs/flow.entity.js';
import { PrimaryUuidV7Column } from '../../shared/decorators/index.js';
import { QuoteStatusENUM } from '../../shared/enums/quote-status.enum.js';
import { QuoteCloseReasonENUM } from '../../shared/enums/quote-close-reason.enum.js';
let ProServiceQuote = class ProServiceQuote {
    id;
    organizationId;
    organization;
    flowId;
    flow;
    requesterUserId;
    requester;
    status;
    assignedAdminUserId;
    assignedAdmin;
    estimatedMinutesLow;
    estimatedMinutesHigh;
    rateLowPerHour;
    rateHighPerHour;
    headlineSummary;
    narrative;
    conversationSummary;
    orgNotes;
    // DTO-SEC-038/SVC-SEC-243: internal-only field — NOT returned to the
    // requesting org. `@Exclude`/`@ApiHideProperty` are a BACKSTOP only (matches
    // the sibling ProServiceQuoteSettings.webhookSecretEncrypted pattern): they
    // protect any FUTURE/other code path that serializes this entity directly
    // through the global ClassSerializerInterceptor. They do NOT protect the
    // real read path today — svc's `toRead()` builds a plain object by hand
    // (not class-transformer serialization), so class-transformer decorators
    // never run on it. The actual fix is `ProServiceQuoteOrgRead` (below /
    // pro-service-quote-read.dto.ts), which omits `adminNotes` from the shape
    // returned to org-facing routes; svc's org controller must project through
    // that type (`toOrgRead()`), never `ProServiceQuoteRead`/`toRead()`.
    adminNotes;
    submittedAt;
    inProgressAt;
    closedAt;
    closedByUserId;
    closedBy;
    closeReason;
    createdAt;
    updatedAt;
};
__decorate([
    ApiProperty({
        description: 'Pro-service quote primary key (UUID v7).',
        example: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
        type: String,
        format: 'uuid',
    }),
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "id", void 0);
__decorate([
    ApiProperty({
        description: 'Owning organization id.',
        example: '11111111-2222-3333-4444-555555555555',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { onDelete: 'CASCADE', nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "organization", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Flow the quote is associated with; null when the request is not flow-specific.',
        example: '018f1a2b-3c4d-7e5f-9a0b-1c2d3e4f5a6b',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "flow", void 0);
__decorate([
    ApiProperty({
        description: 'User id of the org member who submitted the quote request.',
        example: '018f1a2b-3c4d-7e5f-9c0d-1e2f3a4b5c6d',
        type: String,
        format: 'uuid',
    }),
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "requesterUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'RESTRICT', nullable: false }),
    JoinColumn({ name: 'requesterUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "requester", void 0);
__decorate([
    ApiProperty({
        description: 'Lifecycle status of the quote.',
        enum: QuoteStatusENUM,
        enumName: 'QuoteStatusENUM',
        example: QuoteStatusENUM.OPEN,
        default: QuoteStatusENUM.OPEN,
    }),
    Column({ type: 'enum', enum: QuoteStatusENUM, enumName: 'quote_status_enum', default: QuoteStatusENUM.OPEN }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "status", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User id of the platform admin assigned to work on this quote; null when unassigned.',
        example: '018f1a2b-3c4d-7e5f-9d0e-1f2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "assignedAdminUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'assignedAdminUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "assignedAdmin", void 0);
__decorate([
    ApiProperty({
        description: 'Lower bound of the estimated effort in minutes.',
        example: 120,
        type: Number,
    }),
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ProServiceQuote.prototype, "estimatedMinutesLow", void 0);
__decorate([
    ApiProperty({
        description: 'Upper bound of the estimated effort in minutes.',
        example: 240,
        type: Number,
    }),
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ProServiceQuote.prototype, "estimatedMinutesHigh", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Lower bound of hourly rate quoted in USD; null when not yet estimated.',
        example: '150.00',
        type: String,
        nullable: true,
    }),
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "rateLowPerHour", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Upper bound of hourly rate quoted in USD; null when not yet estimated.',
        example: '200.00',
        type: String,
        nullable: true,
    }),
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "rateHighPerHour", void 0);
__decorate([
    ApiProperty({
        description: 'Short headline describing the scope of the pro-service request.',
        example: 'Build Salesforce → Slack nightly summary flow',
        type: String,
    }),
    Column({ type: 'varchar', length: 240, nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "headlineSummary", void 0);
__decorate([
    ApiProperty({
        description: 'Full narrative description of the requested work, written by the requester.',
        example: 'We need a flow that pulls closed-won opportunities from Salesforce each night...',
        type: String,
    }),
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "narrative", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Summary of the intake conversation between requester and admin; null until the conversation is complete.',
        example: 'Requester confirmed Salesforce sandbox access is available.',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "conversationSummary", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Notes visible to the requesting org (e.g. clarifying questions, timeline updates).',
        example: 'We will begin scoping next Monday.',
        type: String,
        nullable: true,
    }),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "orgNotes", void 0);
__decorate([
    Exclude({ toPlainOnly: true }),
    ApiHideProperty(),
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "adminNotes", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp when the quote was submitted by the requester.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    Column({ type: 'timestamptz', nullable: false }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "submittedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO timestamp when an admin moved the quote to IN_PROGRESS; null if not yet started.',
        example: '2026-05-10T09:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "inProgressAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'ISO timestamp when the quote was closed (completed, rejected, or withdrawn); null if still open.',
        example: '2026-05-20T17:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedAt", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'User id of the admin who closed the quote; null when not yet closed.',
        example: '018f1a2b-3c4d-7e5f-9d0e-1f2a3b4c5d6e',
        type: String,
        format: 'uuid',
        nullable: true,
    }),
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedByUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'closedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedBy", void 0);
__decorate([
    ApiPropertyOptional({
        description: 'Reason the quote was closed; null when still open.',
        enum: QuoteCloseReasonENUM,
        enumName: 'QuoteCloseReasonENUM',
        example: QuoteCloseReasonENUM.RESOLVED,
        nullable: true,
    }),
    Column({ type: 'enum', enum: QuoteCloseReasonENUM, enumName: 'quote_close_reason_enum', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closeReason", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp when the quote row was created.',
        example: '2026-05-08T13:24:00.000Z',
        type: String,
        format: 'date-time',
    }),
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "createdAt", void 0);
__decorate([
    ApiProperty({
        description: 'ISO timestamp of the most recent update to the quote row.',
        example: '2026-05-10T09:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    UpdateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "updatedAt", void 0);
ProServiceQuote = __decorate([
    Entity({ name: 'pro_service_quotes' }),
    Index('ix_pro_service_quotes_org_status_created', ['organizationId', 'status', 'createdAt']),
    Index('ix_pro_service_quotes_status_created', ['status', 'createdAt']),
    Index('ix_pro_service_quotes_flow_id', ['flowId'])
], ProServiceQuote);
export { ProServiceQuote };
