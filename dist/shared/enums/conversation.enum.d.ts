export declare enum ChannelKindENUM {
    SLACK = "SLACK",
    DISCORD = "DISCORD",
    TELEGRAM = "TELEGRAM",
    HTTP = "HTTP"
}
export declare enum ConversationRoleENUM {
    USER = "USER",
    ASSISTANT = "ASSISTANT",
    SYSTEM = "SYSTEM"
}
export declare enum PrincipalTypeENUM {
    SLACK_USER = "SLACK_USER",
    KF_USER = "KF_USER",
    EXTERNAL = "EXTERNAL"
}
/**
 * How a chat trigger derives the conversation session key from an inbound
 * message. Scopes conversation MEMORY — which past turns the flow sees as part
 * of "this conversation" — never the reply ADDRESS.
 *
 * WHY THERE IS NO `CUSTOM` MEMBER
 * ------------------------------
 * A `CUSTOM` member existed here (and in the runner's SlackChatTrigger config
 * schema) meaning "session key supplied by the flow author via a preceding
 * component". It was never implementable and was dropped in v0.0.301: a trigger
 * is by definition the FIRST vertex of a run, so there is no preceding
 * component; no config field carries a key or a template an ingress could
 * evaluate; and the session key must exist BEFORE the run is enqueued, because
 * it is what the conversation row is keyed by. Nothing produced inside the run
 * can supply it.
 *
 * Removing it was safe rather than breaking: no code in any repo referenced the
 * member, and until v0.0.301 no shipped path could create a chat trigger row at
 * all (see `sessionKeyStrategy` on WebhookTriggerConfig), so no stored value can
 * hold it. Additive members only from here on — the value persists in
 * `Trigger.config` (jsonb).
 */
export declare enum SessionKeyStrategyENUM {
    /** One session per Slack thread (default). DMs key on the user. */
    THREAD = "THREAD",
    /** One session per channel — every participant shares one memory. */
    CHANNEL = "CHANNEL",
    /** One session per user, across every channel they speak in. */
    USER = "USER"
}
