// ../shared-dto/src/components/component-changelog.dto.ts

/**
 * One row in a component's append-only version history. The entry with
 * version === manifest.version is the "current" entry; older entries describe
 * how the component reached the current version.
 *
 * Spec: docs/superpowers/specs/2026-05-15-component-lifecycle-versioning-and-update-modal-design.md §3.1
 */
export interface ComponentChangelogEntry {
  /** Version that this entry describes — corresponds to manifest.version after the bump. */
  version: number;
  /**
   * True iff the modal must require explicit user acknowledgement of this bump
   * (input removed/renamed/retyped, required-flip, behavioral change).
   * False for additive or doc-only bumps.
   */
  breaking: boolean;
  /** One-line user-facing summary rendered in the modal list row. ≤120 chars. */
  summary: string;
  /** Optional markdown for the per-entry "details" pane. ≤2000 chars. */
  details?: string;
  /** ISO 8601 release date, set by the author at bump time. */
  releasedAt: string;
}
