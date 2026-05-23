export enum ConnectorCategoryENUM {
  HR_PAYROLL = 'HR_PAYROLL',
  COMMUNICATIONS = 'COMMUNICATIONS',
  FINANCE = 'FINANCE',
  LLM = 'LLM',
  DATA = 'DATA',
  DEVTOOLS = 'DEVTOOLS',
  OTHER = 'OTHER',
  STORAGE = 'STORAGE', // NEW — SFTP, S3, future GCS/Azure Blob/MinIO
  SUPPORT = 'SUPPORT', // Zendesk, Freshdesk, etc.
  // Cloud-giant categories (Phase 7). Cross-cut storage/comms/llm/etc. with a
  // vendor-family grouping so the catalog browses by "Google" / "Microsoft" /
  // "Amazon" first, then by individual service.
  GOOGLE = 'GOOGLE',
  MICROSOFT = 'MICROSOFT',
  AMAZON = 'AMAZON',
}
