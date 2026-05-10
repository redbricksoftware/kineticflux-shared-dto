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
exports.Runner = void 0;
const swagger_1 = require("@nestjs/swagger");
const typeorm_1 = require("typeorm");
const decorators_1 = require("../shared/decorators");
const runner_capability_enum_1 = require("../shared/enums/runner-capability.enum");
/**
 * Runner / agent registration row.
 *
 * DRIFT NOTE: This entity was created alongside the Artifact Storage Phase 1
 * spec (`meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md`).
 * The spec assumes a pre-existing runner registration row (§3.1); no such row
 * existed in shared-dto before this commit. svc will need a migration to
 * create the `runners` table when this entity is consumed.
 *
 * Cloud workers register via their startup RPC; on-prem agents register via
 * `runner agent register`. Both paths set `capabilitiesJson` at registration
 * and refresh it on each heartbeat.
 *
 * Cloud workers: selfHosted = false, capabilities = [S3, SFTP]
 * On-prem agents: selfHosted = true,  capabilities = [S3, SFTP, LOCAL_FS]
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §3.1
 */
let Runner = class Runner {
    runnerId;
    hostname;
    selfHosted;
    capabilitiesJson;
    lastHeartbeatAt;
    active;
    createdAt;
    updatedAt;
};
exports.Runner = Runner;
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Runner primary key (UUID v4). Stable across restarts for on-prem agents.',
        example: 'r1b2c3d4-e5f6-7890-abcd-ef1234567890',
        type: String,
        format: 'uuid',
    }),
    (0, decorators_1.PrimaryUuidV7Column)(),
    __metadata("design:type", String)
], Runner.prototype, "runnerId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Hostname of the runner / agent host. Not unique — a host may register multiple times.',
        example: 'worker-prod-1.acme.internal',
        type: String,
    }),
    (0, typeorm_1.Column)({ type: 'text', nullable: false }),
    __metadata("design:type", String)
], Runner.prototype, "hostname", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'True for customer-installable on-prem agents; false for platform cloud workers. ' +
            'Only self-hosted runners may report LOCAL_FS capability.',
        example: false,
        type: Boolean,
        default: false,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false, default: false }),
    __metadata("design:type", Boolean)
], Runner.prototype, "selfHosted", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({
        description: 'Array of DestinationKindENUM / RunnerCapabilityENUM values this runner supports. ' +
            'Set at registration and refreshed on each heartbeat. ' +
            'svc reads this at flow-save and run-enqueue time to validate LOCAL_FS destinations.',
        type: 'array',
        items: { type: 'string', enum: Object.values(runner_capability_enum_1.RunnerCapabilityENUM) },
        example: [runner_capability_enum_1.RunnerCapabilityENUM.S3, runner_capability_enum_1.RunnerCapabilityENUM.SFTP],
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'jsonb', nullable: true }),
    __metadata("design:type", Object)
], Runner.prototype, "capabilitiesJson", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Last heartbeat timestamp from the runner.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
        nullable: true,
    }),
    (0, typeorm_1.Column)({ type: 'timestamptz', nullable: true }),
    __metadata("design:type", Object)
], Runner.prototype, "lastHeartbeatAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'Whether the runner is currently considered online / active.',
        example: true,
        type: Boolean,
        default: true,
    }),
    (0, typeorm_1.Column)({ type: 'boolean', nullable: false, default: true }),
    __metadata("design:type", Boolean)
], Runner.prototype, "active", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the runner first registered.',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.CreateDateColumn)({ type: 'timestamptz', name: 'createdAt' }),
    __metadata("design:type", Date)
], Runner.prototype, "createdAt", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({
        description: 'When the runner row was last updated (registration refresh or heartbeat).',
        example: '2026-05-09T12:00:00.000Z',
        type: String,
        format: 'date-time',
    }),
    (0, typeorm_1.UpdateDateColumn)({ type: 'timestamptz', name: 'updatedAt' }),
    __metadata("design:type", Date)
], Runner.prototype, "updatedAt", void 0);
exports.Runner = Runner = __decorate([
    (0, typeorm_1.Index)('IDX_runners_hostname', ['hostname']),
    (0, typeorm_1.Entity)('runners')
], Runner);
