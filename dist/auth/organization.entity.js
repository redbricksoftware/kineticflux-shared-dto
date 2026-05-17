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
exports.Organization = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const flowRun_enum_1 = require("../shared/enums/flowRun.enum");
const assistMode_enum_1 = require("../shared/enums/assistMode.enum");
const standardField_entity_1 = require("../shared/models/standardField.entity");
let Organization = class Organization {
    organizationId;
    name;
    slug;
    isActive;
    externalOrgId;
    runsMaxConcurrent;
    runsPriorityTier;
    assistMode;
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
exports.Organization = Organization;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Stable UUID for this organization (tenant boundary).',
        example: '4d3b1f2a-9b1c-4f3e-8d6e-1c2a3b4c5d6e',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Organization.prototype, "organizationId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Display name shown in the UI.',
        example: 'Acme Inc.',
        type: String,
    }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'URL-safe slug, unique across all organizations. Lowercase letters, digits, hyphens.',
        example: 'acme-inc',
        type: String,
    }),
    (0, typeorm_1.Index)({ unique: true }),
    (0, typeorm_1.Column)({ nullable: false }),
    __metadata("design:type", String)
], Organization.prototype, "slug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the organization is active. Inactive orgs are read-only.',
        example: true,
        type: Boolean,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', default: true }),
    __metadata("design:type", Boolean)
], Organization.prototype, "isActive", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Optional identifier linking this organization to a record in an external system (CRM, ticketing, professional-services tracking). Free-form, up to 128 characters.',
        example: 'ACME-001',
        type: String,
        required: false,
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'varchar', length: 128, nullable: true }),
    __metadata("design:type", Object)
], Organization.prototype, "externalOrgId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Maximum concurrent flow runs allowed for this organization.',
        example: 5,
        type: Number,
    }),
    (0, typeorm_1.Column)({ type: 'int', nullable: false, default: 5 }),
    __metadata("design:type", Number)
], Organization.prototype, "runsMaxConcurrent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: flowRun_enum_1.RunPriorityTierENUM,
        enumName: 'RunPriorityTierENUM',
        description: 'Priority tier used by the runner queue scheduler.',
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: flowRun_enum_1.RunPriorityTierENUM, nullable: false, default: flowRun_enum_1.RunPriorityTierENUM.DEFAULT }),
    __metadata("design:type", String)
], Organization.prototype, "runsPriorityTier", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        enum: assistMode_enum_1.AssistModeENUM,
        enumName: 'AssistModeENUM',
        description: 'Which Assist credentials this org uses (PLATFORM_KEY = shared platform key, BYOK = customer-supplied).',
    }),
    (0, typeorm_1.Column)({ type: 'enum', enum: assistMode_enum_1.AssistModeENUM, nullable: false, default: assistMode_enum_1.AssistModeENUM.PLATFORM_KEY }),
    __metadata("design:type", String)
], Organization.prototype, "assistMode", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Emails notified when any flow in this org fails. Appended-to (not replaced by) a flow-level contact.',
        example: ['oncall@acme.com'],
        type: [String],
        default: [],
    }),
    (0, typeorm_1.Column)({ type: 'text', array: true, nullable: false, default: () => "'{}'" }),
    __metadata("design:type", Array)
], Organization.prototype, "flowFailureContacts", void 0);
__decorate([
    (0, typeorm_1.Column)(() => standardField_entity_1.StandardFields, { prefix: false }),
    __metadata("design:type", standardField_entity_1.StandardFields)
], Organization.prototype, "standardFields", void 0);
exports.Organization = Organization = __decorate([
    (0, typeorm_1.Entity)('organizations')
], Organization);
