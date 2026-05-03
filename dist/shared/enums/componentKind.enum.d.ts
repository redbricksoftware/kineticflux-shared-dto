/**
 * Whether a component runs inside a flow (ACTION) or initiates a flow run (TRIGGER).
 * Triggers cannot have upstream edges; the runtime invokes them from outside.
 */
export declare enum ComponentKindENUM {
    ACTION = "ACTION",
    TRIGGER = "TRIGGER"
}
