/**
 * High-level grouping for components in the palette UI.
 * Start small; add as we add components. YAGNI.
 */
export enum ComponentCategoryENUM {
  CONNECTOR = 'CONNECTOR',           // vendor-scoped action components (catch-all for SaaS APIs)
  LLM = 'LLM',                       // language model wrappers
  AGENT = 'AGENT',                   // agent components that consume Tool[]
  TRIGGER = 'TRIGGER',               // entry points
  INPUT_OUTPUT = 'INPUT_OUTPUT',     // chat input/output, terminal sinks
  LOGIC = 'LOGIC',                   // if/else, conditions, switches
}
