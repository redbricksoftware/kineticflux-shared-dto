import { TemplateAttributionENUM } from '../shared/enums/templateAttribution.enum.js';
/**
 * SVC-SEC-242 — the metadata half of a staged community-template update, stored
 * in `Template.pendingMetadata` beside the already-staged `pendingNodes` /
 * `pendingEdges`.
 *
 * These are the publisher-authored fields that are visible CROSS-ORG in the
 * community catalog, so they must clear the scan/LLM screen before they go
 * live — exactly like the graph. `name` and `description` are the free-prose
 * ones and carry the real risk (misleading or abusive text, a phishing URL as
 * plain text); `icon`, `gradient` and `attribution` are constrained but travel
 * with them so the update is promoted or discarded as ONE unit rather than
 * half-applied.
 *
 * Shape note: every field is required (nullable where the column is), not
 * optional. A staged update always describes the COMPLETE target metadata, so
 * promoting it is a straight assignment with no "was this field part of the
 * update?" ambiguity at the promote site.
 */
export interface PendingTemplateMetadata {
    name: string;
    description: string | null;
    icon: string | null;
    gradient: string | null;
    attribution: TemplateAttributionENUM;
}
