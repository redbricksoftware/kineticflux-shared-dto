import { TemplateScopeENUM } from '../../src/shared/enums/templateScope.enum.js';
import { TemplateAttributionENUM } from '../../src/shared/enums/templateAttribution.enum.js';
import { TemplateReviewStatusENUM } from '../../src/shared/enums/templateReviewStatus.enum.js';
import { TemplateReportReasonENUM, TemplateReportStatusENUM } from '../../src/shared/enums/templateReport.enum.js';

describe('community template enums', () => {
  it('TemplateScopeENUM gains COMMUNITY', () => {
    expect(Object.values(TemplateScopeENUM)).toEqual(['PLATFORM', 'ORG', 'COMMUNITY']);
  });
  it('attribution / review-status / report enums are key=value', () => {
    expect(Object.values(TemplateAttributionENUM)).toEqual(['ORG_NAME', 'ANONYMOUS']);
    expect(Object.values(TemplateReviewStatusENUM)).toEqual(['SCANNING', 'LIVE', 'PENDING_REVIEW', 'REJECTED', 'SUSPENDED']);
    expect(Object.values(TemplateReportReasonENUM)).toEqual(['MALICIOUS', 'BROKEN', 'INAPPROPRIATE', 'PII_EXPOSED', 'OTHER']);
    expect(Object.values(TemplateReportStatusENUM)).toEqual(['OPEN', 'RESOLVED']);
  });
});
