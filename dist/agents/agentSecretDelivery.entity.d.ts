/**
 * One request of an on-prem agent that svc has accepted. Makes a nonce usable
 * once, and counts the deliveries of an attempt. No names and no values; which
 * secrets were sent is in `secret_access_logs`.
 */
export declare class AgentSecretDelivery {
    flowRunId: string;
    nonce: string;
    attempt: number;
    agentId: string;
    organizationId: string;
    /** The connection whose credentials were asked for; null for the secrets of the run. */
    connectorInstanceId: string | null;
    createdAt: Date;
}
