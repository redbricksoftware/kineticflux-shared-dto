/**
 * Flow graph stored on Flow.data (jsonb). Once flows save against this shape,
 * we cannot change it without a migration.
 */
export interface VertexDTO {
    /** UUID, unique within a flow. Web canvas uses this for xyflow node IDs. */
    vertexId: string;
    /** Matches a ComponentManifestDTO.componentId. */
    componentId: string;
    position: {
        x: number;
        y: number;
    };
    /**
     * Configured input values, keyed by input name.
     * Secrets are NEVER stored here in production — they're resolved at runtime
     * from a vault. In dev/test, secrets may appear here for convenience.
     */
    data: Record<string, unknown>;
}
export interface EdgeDTO {
    edgeId: string;
    sourceVertexId: string;
    sourceOutputName: string;
    targetVertexId: string;
    targetInputName: string;
}
export interface FlowDataDTO {
    vertices: VertexDTO[];
    edges: EdgeDTO[];
}
