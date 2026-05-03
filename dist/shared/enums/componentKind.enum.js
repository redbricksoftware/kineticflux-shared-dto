"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComponentKindENUM = void 0;
/**
 * Whether a component runs inside a flow (ACTION) or initiates a flow run (TRIGGER).
 * Triggers cannot have upstream edges; the runtime invokes them from outside.
 */
var ComponentKindENUM;
(function (ComponentKindENUM) {
    ComponentKindENUM["ACTION"] = "ACTION";
    ComponentKindENUM["TRIGGER"] = "TRIGGER";
})(ComponentKindENUM || (exports.ComponentKindENUM = ComponentKindENUM = {}));
