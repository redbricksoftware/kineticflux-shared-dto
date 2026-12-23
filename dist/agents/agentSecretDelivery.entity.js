var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Column, Entity, Index, PrimaryColumn } from 'typeorm';
/**
 * One request of an on-prem agent that svc has accepted. Makes a nonce usable
 * once, and counts the deliveries of an attempt. No names and no values; which
 * secrets were sent is in `secret_access_logs`.
 */
let AgentSecretDelivery = class AgentSecretDelivery {
    flowRunId;
    nonce;
    attempt;
    agentId;
    organizationId;
    /** The connection whose credentials were asked for; null for the secrets of the run. */
    connectorInstanceId;
    createdAt;
};
__decorate([
    PrimaryColumn({ type: 'uuid' }),
    __metadata("design:type", String)
], AgentSecretDelivery.prototype, "flowRunId", void 0);
__decorate([
    PrimaryColumn({ type: 'text' }),
    __metadata("design:type", String)
], AgentSecretDelivery.prototype, "nonce", void 0);
__decorate([
    Column({ type: 'int' }),
    __metadata("design:type", Number)
], AgentSecretDelivery.prototype, "attempt", void 0);
__decorate([
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], AgentSecretDelivery.prototype, "agentId", void 0);
__decorate([
    Column({ type: 'uuid' }),
    __metadata("design:type", String)
], AgentSecretDelivery.prototype, "organizationId", void 0);
__decorate([
    Column({ type: 'uuid', nullable: true }),
    __metadata("design:type", Object)
], AgentSecretDelivery.prototype, "connectorInstanceId", void 0);
__decorate([
    Column({ type: 'timestamptz', default: () => 'now()' }),
    __metadata("design:type", Date)
], AgentSecretDelivery.prototype, "createdAt", void 0);
AgentSecretDelivery = __decorate([
    Entity('agent_secret_deliveries'),
    Index('IDX_agent_secret_deliveries_agent_created', ['agentId', 'createdAt'])
], AgentSecretDelivery);
export { AgentSecretDelivery };
