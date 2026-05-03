// Optional per-component logging hook surfaced via RunContext.emit. Foundation
// ships the type but does not require any component to use it.

export interface VertexLogEvent {
  level: 'debug' | 'info' | 'warn' | 'error';
  message: string;
  details?: Record<string, unknown>;  // sanitized; not the place for PII
}
