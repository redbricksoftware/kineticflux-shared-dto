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
    publicKey?: string | null;
    publicKeyEnrolledAt?: Date | null;
    /**
     * Whether the key that comes with the registration counts: the registration token was
     * made by somebody who manages secrets. (svc-998-01)
     */
    registrationBringsKey?: boolean;
    /** Hash of the one-time code with which an agent that is registered already enrols its key. */
    enrolmentCodeHash?: string | null;
    enrolmentCodeExpiresAt?: Date | null;
    lastConnectedAt?: Date | null;
    lastConnectedFromIp?: string | null;
    lastDisconnectedAt?: Date | null;
    runsMaxConcurrent: number;
    egressIpAllowlist?: string[] | null;
    tokenLookupKey?: string | null;
    standardFields: StandardFields;
}
