import { type AgentProof } from '../agentSecrets.js';
/** `POST /agent/runs/:flowRunId/secrets`. It names no secrets: svc works out which ones the run needs. */
export declare class AgentProofDto implements AgentProof {
    attempt: number;
    nonce: string;
    replyKey: string;
    signature: string;
}
/** An encrypted reply. Opened with the one-time key, it is the JSON of an {@link AgentSecretsReply} or of the credentials of a connection. */
export declare class AgentSealedReplyDto {
    enc: string;
    ciphertext: string;
}
export interface AgentSecretsReply {
    /** Value by secretRefId. */
    secrets: Record<string, string>;
}
/** `POST /agent/enrol`, with the session token of the agent. */
export declare class AgentEnrolRequestDto {
    enrolmentCode: string;
    publicKey: string;
    signature: string;
}
export declare class AgentEnrolResponseDto {
    keyFingerprint: string;
}
export declare class AgentEnrolmentCodeResponseDto {
    agentId: string;
    enrolmentCode: string;
    enrolmentCodeExpiresAt: Date;
    cliCommand: string;
}
/** One secret that an agent has received, for the list of what to change after a revoke. */
export declare class AgentDeliveredSecretDto {
    secretRefId: string;
    name: string | null;
    firstDeliveredAt: Date;
    lastDeliveredAt: Date;
    deliveries: number;
    lastFlowRunId: string | null;
}
