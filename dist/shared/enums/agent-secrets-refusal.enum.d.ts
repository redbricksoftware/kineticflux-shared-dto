/**
 * Why svc does not send an on-prem agent the values that a run needs. The agent
 * gets only this code: names of secrets and steps are shown in the app alone.
 */
export declare enum AgentSecretsRefusalENUM {
    /** The organization has not turned the delivery on. */
    AGENT_SECRETS_OFF = "AGENT_SECRETS_OFF",
    /** The agent has no key, or is too old to use one. */
    AGENT_NOT_ENROLLED = "AGENT_NOT_ENROLLED",
    /** Not signed with the key of this agent. */
    BAD_SIGNATURE = "BAD_SIGNATURE",
    /** Not a run that this agent has just claimed, or not this attempt of it. */
    RUN_NOT_CLAIMED = "RUN_NOT_CLAIMED",
    /** The same request once more, or too many for this attempt. */
    ALREADY_DELIVERED = "ALREADY_DELIVERED",
    VAULT_LOCKED = "VAULT_LOCKED",
    SECRET_NOT_ALLOWED = "SECRET_NOT_ALLOWED",
    /** Deleted, turned off, or never a secret of this organization. */
    SECRET_UNAVAILABLE = "SECRET_UNAVAILABLE",
    /** Nothing is wrong with the request: the values cannot be read or sent right now. */
    TRY_AGAIN = "TRY_AGAIN"
}
