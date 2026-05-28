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
exports.Agent = void 0;
const typeorm_1 = require("typeorm");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
const organization_entity_1 = require("../auth/organization.entity");
const decorators_1 = require("../shared/decorators");
const standardField_entity_1 = require("../shared/models/standardField.entity");
const agent_status_enum_1 = require("../shared/enums/agent-status.enum");
let Agent = class Agent extends standardField_entity_1.StandardFields {
    agentId;
    organizationId;
    organization;
    name;
    description;
    status;
    registrationTokenHash;
    registrationTokenExpiresAt;
    sessionTokenHash;
    lastConnectedAt;
    lastConnectedFromIp;
    lastDisconnectedAt;
    runsMaxConcurrent;
    egressIpAllowlist;
    // Non-secret bearer-token lookup index. Populated at token issuance by svc
    // (Lane S `deriveLookupKey`) so the auth path can find the matching agent
    // row by an indexed equality predicate instead of an O(N) argon2 scan over
    // every active agent. This is a token *prefix* / HMAC index, NOT the token
    // hash, so it carries no @Exclude — but @ApiHideProperty keeps it out of the
    // Swagger surface. Migration owner: Lane S MIG-5
    // (CREATE INDEX CONCURRENTLY ix_agents_token_lookup ... WHERE "isActive"=true).
    tokenLookupKey;
};
exports.Agent = Agent;
__decorate([
    (0, decorators_1.PrimaryUuidV7Column)(),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], Agent.prototype, "agentId", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'uuid' }),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], Agent.prototype, "organizationId", void 0);
__decorate([
    (0, typeorm_1.ManyToOne)(() => organization_entity_1.Organization, { onDelete: 'CASCADE' }),
    (0, typeorm_1.JoinColumn)({ name: 'organizationId' }),
    __metadata("design:type", Object)
], Agent.prototype, "organization", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text' }),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], Agent.prototype, "name", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], Agent.prototype, "description", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'enum', enum: agent_status_enum_1.AgentStatusENUM }),
    (0, swagger_1.ApiProperty)({ enum: agent_status_enum_1.AgentStatusENUM }),
    __metadata("design:type", String)
], Agent.prototype, "status", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    (0, class_transformer_1.Exclude)({ toPlainOnly: true }),
    (0, swagger_1.ApiHideProperty)(),
    __metadata("design:type", Object)
], Agent.prototype, "registrationTokenHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Agent.prototype, "registrationTokenExpiresAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    (0, class_transformer_1.Exclude)({ toPlainOnly: true }),
    (0, swagger_1.ApiHideProperty)(),
    __metadata("design:type", Object)
], Agent.prototype, "sessionTokenHash", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], Agent.prototype, "lastConnectedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], Agent.prototype, "lastConnectedFromIp", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    (0, swagger_1.ApiPropertyOptional)(),
    __metadata("design:type", Object)
], Agent.prototype, "lastDisconnectedAt", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'int', default: 5 }),
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], Agent.prototype, "runsMaxConcurrent", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', array: true, nullable: true }),
    (0, swagger_1.ApiPropertyOptional)({ type: [String] }),
    __metadata("design:type", Object)
], Agent.prototype, "egressIpAllowlist", void 0);
__decorate([
    (0, typeorm_1.Column)({ type: 'text', nullable: true }),
    (0, typeorm_1.Index)(),
    (0, swagger_1.ApiHideProperty)(),
    __metadata("design:type", Object)
], Agent.prototype, "tokenLookupKey", void 0);
exports.Agent = Agent = __decorate([
    (0, typeorm_1.Entity)('agents'),
    (0, typeorm_1.Index)(['organizationId', 'status']),
    (0, typeorm_1.Index)(['status'])
], Agent);
