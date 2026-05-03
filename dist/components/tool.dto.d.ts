/**
 * Wire-format shape of an agent tool produced by tool-emitting components
 * (e.g., ADPTools). The runtime `Tool` type in runner/ extends this with an
 * `invoke(...)` function that is NOT serialized to manifests.
 */
export interface ToolDTO {
    name: string;
    description: string;
    /** JSON-Schema describing the arguments the tool accepts. */
    inputSchema: unknown;
}
