import { getMetadataArgsStorage } from 'typeorm';
import { Template } from '../../src/templates/template.entity.js';

describe('Template community columns', () => {
  const cols = getMetadataArgsStorage().columns.filter((c) => c.target === Template).map((c) => c.propertyName);
  it.each([
    'publishedByUserId', 'attribution', 'reviewStatus', 'scanVerdict', 'sourceFlowId',
    'installCount', 'reportCount', 'reviewNote', 'pendingNodes', 'pendingEdges',
    'pendingScanVerdict', 'pendingReviewStatus', 'approvedAt',
  ])('%s is a mapped column', (name) => {
    expect(cols).toContain(name);
  });
  it('scope-coherence CHECK covers COMMUNITY', () => {
    const checks = getMetadataArgsStorage().checks.filter((c) => c.target === Template);
    const coherence = checks.find((c) => c.name === 'ck_template_scope_org_coherence');
    expect(coherence?.expression).toContain("'COMMUNITY'");
    expect(checks.some((c) => c.name === 'ck_template_community_moderation')).toBe(true);
  });
});
