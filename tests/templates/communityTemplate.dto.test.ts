import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { PublishCommunityTemplateDTO, ReportTemplateDTO } from '../../src/templates/communityTemplate.dto.js';
import { TemplateAttributionENUM } from '../../src/shared/enums/templateAttribution.enum.js';
import { TemplateReportReasonENUM } from '../../src/shared/enums/templateReport.enum.js';

describe('community template DTOs', () => {
  it('PublishCommunityTemplateDTO requires sourceFlowId, name, attribution', async () => {
    const bad = plainToInstance(PublishCommunityTemplateDTO, {});
    const errs = await validate(bad);
    const props = errs.map((e) => e.property);
    expect(props).toEqual(expect.arrayContaining(['sourceFlowId', 'name', 'attribution']));

    const good = plainToInstance(PublishCommunityTemplateDTO, {
      sourceFlowId: '0197d000-0000-7000-8000-000000000001',
      name: 'Community webhook to Slack',
      attribution: TemplateAttributionENUM.ORG_NAME,
    });
    expect(await validate(good)).toHaveLength(0);
  });
  it('ReportTemplateDTO validates reason enum and caps note length', async () => {
    const bad = plainToInstance(ReportTemplateDTO, { reason: 'NOPE', note: 'x'.repeat(2001) });
    const errs = await validate(bad);
    expect(errs.map((e) => e.property)).toEqual(expect.arrayContaining(['reason', 'note']));
    const good = plainToInstance(ReportTemplateDTO, { reason: TemplateReportReasonENUM.MALICIOUS });
    expect(await validate(good)).toHaveLength(0);
  });
});
