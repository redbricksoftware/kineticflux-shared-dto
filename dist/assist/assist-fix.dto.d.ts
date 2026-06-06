/**
 * A single proposed edit bundled inside a `propose_flow_fix` call. v1 supports
 * only `set_field` (covers the vast majority of fix-on-failure cases). The
 * discriminated union is intentionally extensible (future: add_node / add_edge /
 * remove_node / remove_edge) — keep the `kind` discriminant.
 *
 * `value` mirrors the value union accepted by `set_field_value`. It must NEVER
 * carry a raw secret — secrets travel as `{ variableName }` references created
 * via `request_user_input`. The svc-side `applySetField` rejects raw
 * secret-shaped strings defensively.
 */
export type FixChange = {
    kind: 'set_field';
    /** Vertex (node) id to edit. */
    vertexId: string;
    /** snake_case manifest input name (NOT the displayName). */
    fieldName: string;
    value: string | number | boolean | null | {
        variableName: string;
    } | Record<string, unknown> | unknown[];
};
