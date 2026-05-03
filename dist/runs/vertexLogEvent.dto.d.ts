export interface VertexLogEvent {
    level: 'debug' | 'info' | 'warn' | 'error';
    message: string;
    details?: Record<string, unknown>;
}
