/**
 * Whether a component runs inside a flow (ACTION), initiates a flow run (TRIGGER),
 * or halts the run when reached (TERMINATOR).
 * Triggers cannot have upstream edges; the runtime invokes them from outside.
 * Terminators run normally, then halt the run.
 */
export var ComponentKindENUM;
(function (ComponentKindENUM) {
    ComponentKindENUM["ACTION"] = "ACTION";
    ComponentKindENUM["TRIGGER"] = "TRIGGER";
    ComponentKindENUM["TERMINATOR"] = "TERMINATOR";
})(ComponentKindENUM || (ComponentKindENUM = {}));
