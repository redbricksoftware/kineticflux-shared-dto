import { getMetadataArgsStorage } from 'typeorm';
import { TemplateReport } from '../../src/templates/templateReport.entity.js';
import { TemplateRating } from '../../src/templates/templateRating.entity.js';
import { TemplateInstall } from '../../src/templates/templateInstall.entity.js';

describe('TemplateReport / TemplateRating entities', () => {
  it('template_reports has a partial unique on (templateId, reportedByUserId) WHERE OPEN', () => {
    const idx = getMetadataArgsStorage().indices.find(
      (i) => i.target === TemplateReport && i.name === 'uq_template_reports_open_per_user',
    );
    expect(idx?.unique).toBe(true);
    expect(idx?.where).toBe(`"status" = 'OPEN'`);
  });
  it('template_ratings has a full unique on (templateId, userId)', () => {
    const idx = getMetadataArgsStorage().indices.find(
      (i) => i.target === TemplateRating && i.name === 'uq_template_ratings_user',
    );
    expect(idx?.unique).toBe(true);
  });
  it('template_installs has a full unique on (templateId, organizationId)', () => {
    const idx = getMetadataArgsStorage().indices.find(
      (i) => i.target === TemplateInstall && i.name === 'uq_template_installs_org',
    );
    expect(idx?.unique).toBe(true);
    const cols = getMetadataArgsStorage()
      .columns.filter((c) => c.target === TemplateInstall)
      .map((c) => c.propertyName);
    expect(cols).toEqual(expect.arrayContaining(['installId', 'templateId', 'organizationId', 'createdAt']));
  });
});
