"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProServiceQuote = void 0;
const typeorm_1 = require("typeorm");
const organization_entity_1 = require("../../auth/organization.entity");
const user_entity_1 = require("../../auth/user.entity");
const flow_entity_1 = require("../../runs/flow.entity");
const decorators_1 = require("../../shared/decorators");
const quote_status_enum_1 = require("../../shared/enums/quote-status.enum");
const quote_close_reason_enum_1 = require("../../shared/enums/quote-close-reason.enum");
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
exports.ProServiceQuote = ProServiceQuote;
__decorate([
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "id", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { onDelete: 'CASCADE', nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId', referencedColumnName: 'organizationId' }),
    __metadata("design:type", organization_entity_1.Organization)
], ProServiceQuote.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "flowId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => flow_entity_1.Flow, { onDelete: 'SET NULL', nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'flowId', referencedColumnName: 'flowId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "flow", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "requesterUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { onDelete: 'RESTRICT', nullable: false }),
    (0, typeorm_1.JoinColumn)({ name: 'requesterUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", user_entity_1.User)
], ProServiceQuote.prototype, "requester", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: quote_status_enum_1.QuoteStatusENUM, enumName: 'quote_status_enum', default: quote_status_enum_1.QuoteStatusENUM.OPEN }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "assignedAdminUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { onDelete: 'SET NULL', nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'assignedAdminUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "assignedAdmin", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ProServiceQuote.prototype, "estimatedMinutesLow", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'integer', nullable: false }),
    __metadata("design:type", Number)
], ProServiceQuote.prototype, "estimatedMinutesHigh", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "rateLowPerHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'numeric', precision: 10, scale: 2, nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "rateHighPerHour", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'varchar', length: 240, nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "headlineSummary", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], ProServiceQuote.prototype, "narrative", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "conversationSummary", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "orgNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "adminNotes", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: false }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "submittedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "inProgressAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedByUserId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => user_entity_1.User, { onDelete: 'SET NULL', nullable: true }),
    (0, typeorm_1.JoinColumn)({ name: 'closedByUserId', referencedColumnName: 'userId' }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closedBy", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: quote_close_reason_enum_1.QuoteCloseReasonENUM, enumName: 'quote_close_reason_enum', nullable: true }),
    __metadata("design:type", Object)
], ProServiceQuote.prototype, "closeReason", void 0);
__decorate([
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "createdAt", void 0);
__decorate([
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz' }),
    __metadata("design:type", Date)
], ProServiceQuote.prototype, "updatedAt", void 0);
exports.ProServiceQuote = ProServiceQuote = __decorate([
    (0, typeorm_1.Entity)({ name: 'pro_service_quotes' }),
    (0, typeorm_1.Index)('ix_pro_service_quotes_org_status_created', ['organizationId', 'status', 'createdAt']),
    (0, typeorm_1.Index)('ix_pro_service_quotes_status_created', ['status', 'createdAt']),
    (0, typeorm_1.Index)('ix_pro_service_quotes_flow_id', ['flowId'])
], ProServiceQuote);
