import { AgentStatusENUM } from '../../shared/enums/agent-status.enum';
export declare class AgentResponseDto {
    agentId: string;
    organizationId: string;
    name: string;
    description?: string | null;
    status: AgentStatusENUM;
    lastConnectedAt?: Date | null;
    lastConnectedFromIp?: string | null;
    lastDisconnectedAt?: Date | null;
    runsMaxConcurrent: number;
    egressIpAllowlist?: string[] | null;
    createdDate: Date;
    updatedDate: Date;
}
