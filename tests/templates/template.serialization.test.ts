/**
 * Template @Exclude backstop (roulette F3 + templateenti-1-1): the admin-only /
 * unreviewed sensitive columns carry `@Exclude({ toPlainOnly: true })` so a raw
 * `Template` serialized through svc's global ClassSerializerInterceptor (or a
 * structured log) fails safe and never leaks scan findings / publisher identity
 * / private-flow provenance / the NOT-YET-SCANNED staged graph. Matches the
 * ProServiceQuoteSettings.adminNotes house pattern. The admin review queue and
 * the org-scoped publisher row still surface some of these deliberately — but
 * through plain-object DTO mappers (`AdminCommunityTemplateRowDTO`,
 * `MyCommunityTemplateRowDTO`) that copy each field by explicit access, which is
 * unaffected by these entity-scoped class-transformer decorators.
 *
 * templateenti-1-1 extended the backstop to the staged-update graph buffer —
 * `pendingNodes` / `pendingEdges` (the exact payload the community scan pipeline
 * exists to check) and `pendingReviewStatus` — which previously had only
 * `@Column` while their staged siblings (`pendingScanVerdict`, `pendingMetadata`)
 * were already backstopped.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { Template } from '../../src/templates/template.entity.js';
import { TemplateAttributionENUM } from '../../src/shared/enums/templateAttribution.enum.js';
import { TemplateReviewStatusENUM } from '../../src/shared/enums/templateReviewStatus.enum.js';
import { TemplateScopeENUM } from '../../src/shared/enums/templateScope.enum.js';
import { TemplateStatusENUM } from '../../src/shared/enums/templateStatus.enum.js';

const SENSITIVE_FIELDS = [
  'scanVerdict',
  'pendingScanVerdict',
  'pendingMetadata',
  'publishedByUserId',
  'sourceFlowId',
  // templateenti-1-1 additions — the staged, not-yet-scanned update buffer:
  'pendingNodes',
  'pendingEdges',
  'pendingReviewStatus',
] as const;

function buildTemplate(): Template {
  return Object.assign(new Template(), {
    templateId: '0197d000-0000-7000-8000-000000000001',
    scope: TemplateScopeENUM.COMMUNITY,
    organizationId: '0197d000-0000-7000-8000-0000000000aa',
    name: 'Stripe to Slack',
    description: 'Posts a Slack message on every charge.',
    icon: 'credit-card',
    gradient: 'sunset',
    nodes: [],
    edges: [],
    status: TemplateStatusENUM.ACTIVE,
    installCount: 3,
    reportCount: 0,
    reviewStatus: TemplateReviewStatusENUM.LIVE,
    attribution: TemplateAttributionENUM.ANONYMOUS,
    lockVersion: 1,
    createdAt: new Date('2026-01-01T00:00:00.000Z'),
    updatedAt: new Date('2026-01-01T00:00:00.000Z'),
    // sensitive, non-null so a leak would be observable:
    publishedByUserId: '0197d000-0000-7000-8000-0000000000bb',
    sourceFlowId: '0197d000-0000-7000-8000-0000000000cc',
    scanVerdict: { scannerVersion: 1, scannedAt: '2026-01-01T00:00:00.000Z', findings: [{ code: 'secret_shaped_value', detail: 'sk_live_XXXX in node-1.apiKey' }], llm: 'FLAGGED' },
    pendingScanVerdict: { scannerVersion: 1, scannedAt: '2026-01-02T00:00:00.000Z', findings: [], llm: 'CLEAN' },
    pendingMetadata: { name: 'Renamed', description: 'new text', icon: null, gradient: null, attribution: TemplateAttributionENUM.ORG_NAME },
    // templateenti-1-1: staged update buffer — non-null so a leak would be observable:
    pendingNodes: [{ id: 'staged-node-1', position: { x: 0, y: 0 }, data: { apiKey: 'sk_live_STAGED_SECRET' } }],
    pendingEdges: [{ id: 'staged-edge-1', source: 'staged-node-1', target: 'staged-node-2' }],
    pendingReviewStatus: TemplateReviewStatusENUM.SCANNING,
  });
}

describe('Template serialization backstop (roulette F3)', () => {
  it.each(SENSITIVE_FIELDS)('drops %s from instanceToPlain output', (field) => {
    const plain = instanceToPlain(buildTemplate());
    expect(plain).not.toHaveProperty(field);
  });

  it('still serializes non-sensitive catalog fields', () => {
    const plain = instanceToPlain(buildTemplate());
    expect(plain).toMatchObject({
      templateId: '0197d000-0000-7000-8000-000000000001',
      name: 'Stripe to Slack',
      description: 'Posts a Slack message on every charge.',
      reviewStatus: TemplateReviewStatusENUM.LIVE,
      installCount: 3,
    });
  });
});
