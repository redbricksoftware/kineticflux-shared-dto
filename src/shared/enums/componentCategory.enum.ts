/**
 * High-level grouping for components in the palette UI.
 * Start small; add as we add components. YAGNI.
 */
export enum ComponentCategoryENUM {
  CONNECTOR = 'CONNECTOR',           // vendor-scoped or vendor-agnostic action components (catch-all for SaaS APIs and HTTP/SFTP/SQL primitives)
  LLM = 'LLM',                       // language model wrappers
  AGENT = 'AGENT',                   // agent components that consume Tool[]
  TRIGGER = 'TRIGGER',               // entry points
  INPUT_OUTPUT = 'INPUT_OUTPUT',     // chat input/output, terminal sinks
  LOGIC = 'LOGIC',                   // if/else, conditions, switches
  FILES = 'FILES',                   // file creation + transport (CreateFile, SFTP/S3 upload/download/list/delete, future GCS/Azure Blob)
  DATA_WAREHOUSE = 'DATA_WAREHOUSE', // columnar / analytical data stores (BigQuery, Snowflake, Databricks, Redshift)
  DEVELOPER_TOOLS = 'DEVELOPER_TOOLS', // SCM, CI/CD, and developer platform APIs (GitHub, GitLab, Jira, etc.)
}
