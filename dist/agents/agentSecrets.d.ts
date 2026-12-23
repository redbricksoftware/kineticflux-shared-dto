/**
 * What svc and the on-prem agent must agree on, to the byte, when saved secrets
 * are sent to an agent (svc-003-03, runner-003-03). No crypto here: each side
 * signs, verifies, seals and opens with its own.
 *
 * Keys, signatures and nonces are base64url without padding. The key of an agent
 * is Ed25519, the one-time key for a reply X25519, both as their 32 raw bytes.
 */
/** With value `AGENT_SECRETS_VERSION` on every request of an agent that can fetch secrets. A header, because svc refuses fields that it does not know. */
export declare const AGENT_SECRETS_HEADER = "x-kf-agent-secrets";
export declare const AGENT_SECRETS_VERSION = "1";
/** The public half of the agent's key, sent when it registers. An svc that does not know it ignores it. */
export declare const AGENT_PUBLIC_KEY_HEADER = "x-kf-agent-public-key";
/** An {@link AgentProof} as base64url of its JSON, where the body belongs to an older contract. */
export declare const AGENT_PROOF_HEADER = "x-kf-agent-proof";
/** 32 bytes as base64url. */
export declare const AGENT_KEY_PATTERN: RegExp;
/** 16 bytes as base64url. */
export declare const AGENT_NONCE_PATTERN: RegExp;
/** 64 bytes as base64url. */
export declare const AGENT_SIGNATURE_PATTERN: RegExp;
/** What an agent sends to show that a request is its own. */
export interface AgentProof {
    /** The attempt of the run that it claimed. */
    attempt: number;
    /** Never used before. */
    nonce: string;
    /** The public half of a key made for this one reply. */
    replyKey: string;
    signature: string;
}
export interface AgentRequestToSign extends Omit<AgentProof, 'signature'> {
    agentId: string;
    flowRunId: string;
    /** Only for the credentials of a connection. */
    connectorInstanceId?: string;
}
/** What the agent signs. The path is the one that svc knows, whatever a proxy puts before it. */
export declare function agentSigningText(request: AgentRequestToSign): string;
/** What the sealed reply is bound to: it opens only as the reply to this one request. */
export declare function agentReplyContext(request: AgentRequestToSign): string;
/** What an agent signs to enrol a key, so that nobody enrols one that is not theirs. */
export declare const agentEnrolmentText: (agentId: string, enrolmentCode: string, publicKey: string) => string;
