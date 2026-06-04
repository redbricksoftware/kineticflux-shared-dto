import { Relation } from 'typeorm';
import { Organization } from '../auth/organization.entity.js';
import { StandardFields } from '../shared/models/standardField.entity.js';
import { AgentStatusENUM } from '../shared/enums/agent-status.enum.js';
export declare class Agent {
    agentId: string;
    ensureAgentId(): void;
    organizationId: string;
    organization?: Relation<Organization>;
    name: string;
    description?: string | null;
    status: AgentStatusENUM;
    registrationTokenHash?: string | null;
    registrationTokenExpiresAt?: Date | null;
    sessionTokenHash?: string | null;
    lastConnectedAt?: Date | null;
    lastConnectedFromIp?: string | null;
    lastDisconnectedAt?: Date | null;
    runsMaxConcurrent: number;
    egressIpAllowlist?: string[] | null;
    tokenLookupKey?: string | null;
    standardFields: StandardFields;
}
