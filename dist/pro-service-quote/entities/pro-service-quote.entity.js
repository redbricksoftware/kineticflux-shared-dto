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
    PrimaryUuidV7Column(),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "id", void 0);
__decorate([
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "organizationId", void 0);
__decorate([
    ManyToOne(() => Organization, { onDelete: 'CASCADE', nullable: false }),
    JoinColumn({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "organization", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "flowId", void 0);
__decorate([
    ManyToOne(() => Flow, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "flow", void 0);
__decorate([
    Column({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "requesterUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'RESTRICT', nullable: false }),
    JoinColumn({ name: 'requesterUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "requester", void 0);
__decorate([
    Column({ type: 'enum', enum: QuoteStatusENUM, enumName: 'quote_status_enum', default: QuoteStatusENUM.OPEN }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "status", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "assignedAdminUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'assignedAdminUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "assignedAdmin", void 0);
__decorate([
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ProServiceQuote.prototype, "estimatedMinutesLow", void 0);
__decorate([
    Column({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ProServiceQuote.prototype, "estimatedMinutesHigh", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "rateLowPerHour", void 0);
__decorate([
    Column({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "rateHighPerHour", void 0);
__decorate([
    Column({ type: 'varchar', length: 240, nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "headlineSummary", void 0);
__decorate([
    Column({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "narrative", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "conversationSummary", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "orgNotes", void 0);
__decorate([
    Column({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "adminNotes", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: false }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "submittedAt", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "inProgressAt", void 0);
__decorate([
    Column({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedAt", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedByUserId", void 0);
__decorate([
    ManyToOne(() => User, { onDelete: 'SET NULL', nullable: true }),
    JoinColumn({ name: 'closedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedBy", void 0);
__decorate([
    Column({ type: 'enum', enum: QuoteCloseReasonENUM, enumName: 'quote_close_reason_enum', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closeReason", void 0);
__decorate([
    CreateDateColumn({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "createdAt", void 0);
__decorate([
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
