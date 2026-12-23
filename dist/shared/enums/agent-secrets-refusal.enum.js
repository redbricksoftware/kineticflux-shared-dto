/**
 * Why svc does not send an on-prem agent the values that a run needs. The agent
 * gets only this code: names of secrets and steps are shown in the app alone.
 */
export var AgentSecretsRefusalENUM;
(function (AgentSecretsRefusalENUM) {
    /** The organization has not turned the delivery on. */
    AgentSecretsRefusalENUM["AGENT_SECRETS_OFF"] = "AGENT_SECRETS_OFF";
    /** The agent has no key, or is too old to use one. */
    AgentSecretsRefusalENUM["AGENT_NOT_ENROLLED"] = "AGENT_NOT_ENROLLED";
    /** Not signed with the key of this agent. */
    AgentSecretsRefusalENUM["BAD_SIGNATURE"] = "BAD_SIGNATURE";
    /** Not a run that this agent has just claimed, or not this attempt of it. */
    AgentSecretsRefusalENUM["RUN_NOT_CLAIMED"] = "RUN_NOT_CLAIMED";
    /** The same request once more, or too many for this attempt. */
    AgentSecretsRefusalENUM["ALREADY_DELIVERED"] = "ALREADY_DELIVERED";
    AgentSecretsRefusalENUM["VAULT_LOCKED"] = "VAULT_LOCKED";
    AgentSecretsRefusalENUM["SECRET_NOT_ALLOWED"] = "SECRET_NOT_ALLOWED";
    /** Deleted, turned off, or never a secret of this organization. */
    AgentSecretsRefusalENUM["SECRET_UNAVAILABLE"] = "SECRET_UNAVAILABLE";
    /** Nothing is wrong with the request: the values cannot be read or sent right now. */
    AgentSecretsRefusalENUM["TRY_AGAIN"] = "TRY_AGAIN";
})(AgentSecretsRefusalENUM || (AgentSecretsRefusalENUM = {}));
