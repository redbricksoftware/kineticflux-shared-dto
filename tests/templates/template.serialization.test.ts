/**
 * Template @Exclude backstop (roulette F3): the admin-only sensitive columns
 * (`scanVerdict`, `pendingScanVerdict`, `pendingMetadata`, `publishedByUserId`,
 * `sourceFlowId`) carry `@Exclude({ toPlainOnly: true })` so a raw `Template`
 * serialized through svc's global ClassSerializerInterceptor (or a structured
 * log) fails safe and never leaks scan findings / publisher identity /
 * private-flow provenance. Matches the ProServiceQuoteSettings.adminNotes house
 * pattern. The admin review queue still surfaces these fields deliberately —
 * but through the `AdminCommunityTemplateRowDTO` plain-object mapper, which is
 * unaffected by these entity-scoped class-transformer decorators.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { Template } from '../../src/templates/template.entity.js';
import { TemplateAttributionENUM } from '../../src/shared/enums/templateAttribution.enum.js';
import { TemplateReviewStatusENUM } from '../../src/shared/enums/templateReviewStatus.enum.js';
import { TemplateScopeENUM } from '../../src/shared/enums/templateScope.enum.js';
import { TemplateStatusENUM } from '../../src/shared/enums/templateStatus.enum.js';

const SENSITIVE_FIELDS = ['scanVerdict', 'pendingScanVerdict', 'pendingMetadata', 'publishedByUserId', 'sourceFlowId'] as const;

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
