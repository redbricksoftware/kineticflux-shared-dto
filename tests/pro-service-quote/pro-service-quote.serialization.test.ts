/**
 * DTO-SEC-038/SVC-SEC-243: ProServiceQuote.adminNotes is internal-only
 * ("NOT returned to the requesting org") and must carry the house
 * serialization guard (@Exclude({toPlainOnly}) + @ApiHideProperty), matching
 * the sibling ProServiceQuoteSettings.webhookSecretEncrypted pattern
 * (DTO-SEC-020). This is a BACKSTOP only — it protects any code path that
 * serializes the entity through class-transformer (e.g. the global
 * ClassSerializerInterceptor). The real fix for the live org-read leak is
 * `ProServiceQuoteOrgRead` (pro-service-quote-read.dto.ts) + svc's
 * `toOrgRead()`, pinned separately in svc.
 */
import 'reflect-metadata';
import { instanceToPlain } from 'class-transformer';
import { ProServiceQuote } from '../../src/pro-service-quote/entities/pro-service-quote.entity.js';
import { QuoteStatusENUM } from '../../src/shared/enums/quote-status.enum.js';

function buildQuote(): ProServiceQuote {
  return Object.assign(new ProServiceQuote(), {
    id: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
    organizationId: '11111111-2222-3333-4444-555555555555',
    flowId: null,
    requesterUserId: '22222222-3333-4444-5555-666666666666',
    status: QuoteStatusENUM.OPEN,
    assignedAdminUserId: null,
    estimatedMinutesLow: 60,
    estimatedMinutesHigh: 120,
    rateLowPerHour: '100.00',
    rateHighPerHour: '150.00',
    headlineSummary: 'Sync Salesforce opportunities nightly',
    narrative: 'We need a flow that pulls closed-won opportunities from Salesforce each night...',
    conversationSummary: null,
    orgNotes: 'We will begin scoping next Monday.',
    adminNotes: 'Customer seems flexible on timeline; upsell opportunity.',
    submittedAt: new Date('2026-07-01T00:00:00.000Z'),
    inProgressAt: null,
    closedAt: null,
    closedByUserId: null,
    closeReason: null,
    createdAt: new Date('2026-07-01T00:00:00.000Z'),
    updatedAt: new Date('2026-07-01T00:00:00.000Z'),
  });
}

describe('ProServiceQuote serialization (DTO-SEC-038/SVC-SEC-243)', () => {
  it('excludes adminNotes from instanceToPlain output', () => {
    const plain = instanceToPlain(buildQuote());
    expect(plain).not.toHaveProperty('adminNotes');
  });

  it('still serializes non-sensitive fields, including the org-visible orgNotes', () => {
    const plain = instanceToPlain(buildQuote());
    expect(plain).toMatchObject({
      id: '018f1a2b-3c4d-7e5f-8a9b-0c1d2e3f4a5b',
      headlineSummary: 'Sync Salesforce opportunities nightly',
      orgNotes: 'We will begin scoping next Monday.',
    });
  });
});
