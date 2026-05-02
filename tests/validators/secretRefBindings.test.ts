import { NODE_REGISTRY } from '../../src/nodes';
import type { FlowGraph } from '../../src/runs/flow.entity';
import type { SecretRefRow } from '../../src/validators/types';
import { validateSecretRefBindings } from '../../src/validators/secretRefBindings';

const ORG = '11111111-1111-1111-1111-111111111111';
const OTHER_ORG = '22222222-2222-2222-2222-222222222222';
const REF_OK = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';
const REF_OTHER = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb';
const REF_INACTIVE = 'cccccccc-cccc-cccc-cccc-cccccccccccc';

const httpNodeWithSecret = (secretRefId: string) => ({
  id: 'n1',
  type: 'httpRequest',
  position: { x: 0, y: 0 },
  data: { method: 'GET', url: 'https://x', apiKey: secretRefId },
});

describe('validateSecretRefBindings', () => {
  it('returns no errors when all secret fields resolve to active refs in the same org', () => {
    const graph: FlowGraph = {
      nodes: [httpNodeWithSecret(REF_OK)],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const fetched: SecretRefRow[] = [
      { secretRefId: REF_OK, organizationId: ORG, isActive: true, vaultPath: 'secret/data/orgs/o/r' },
    ];
    expect(validateSecretRefBindings(graph, NODE_REGISTRY, fetched, ORG)).toEqual([]);
  });

  it('flags SECRET_REF_NOT_FOUND when a referenced ref is missing', () => {
    const graph: FlowGraph = {
      nodes: [httpNodeWithSecret(REF_OK)],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const errors = validateSecretRefBindings(graph, NODE_REGISTRY, [], ORG);
    expect(errors).toContainEqual({
      code: 'SECRET_REF_NOT_FOUND',
      nodeId: 'n1',
      fieldName: 'apiKey',
      secretRefId: REF_OK,
    });
  });

  it('flags SECRET_REF_WRONG_ORG for cross-tenant ids', () => {
    const graph: FlowGraph = {
      nodes: [httpNodeWithSecret(REF_OTHER)],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const fetched: SecretRefRow[] = [
      { secretRefId: REF_OTHER, organizationId: OTHER_ORG, isActive: true, vaultPath: 'secret/data/orgs/other/r' },
    ];
    expect(validateSecretRefBindings(graph, NODE_REGISTRY, fetched, ORG)).toContainEqual({
      code: 'SECRET_REF_WRONG_ORG',
      nodeId: 'n1',
      fieldName: 'apiKey',
      secretRefId: REF_OTHER,
    });
  });

  it('flags SECRET_REF_INACTIVE for soft-deleted refs', () => {
    const graph: FlowGraph = {
      nodes: [httpNodeWithSecret(REF_INACTIVE)],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    const fetched: SecretRefRow[] = [
      { secretRefId: REF_INACTIVE, organizationId: ORG, isActive: false, vaultPath: 'secret/data/orgs/o/r' },
    ];
    expect(validateSecretRefBindings(graph, NODE_REGISTRY, fetched, ORG)).toContainEqual({
      code: 'SECRET_REF_INACTIVE',
      nodeId: 'n1',
      fieldName: 'apiKey',
      secretRefId: REF_INACTIVE,
    });
  });

  it('returns no errors when nodes have no secret fields populated', () => {
    const graph: FlowGraph = {
      nodes: [{
        id: 'n1',
        type: 'httpRequest',
        position: { x: 0, y: 0 },
        data: { method: 'GET', url: 'https://x' }, // apiKey omitted (optional)
      }],
      edges: [],
      viewport: { x: 0, y: 0, zoom: 1 },
    };
    expect(validateSecretRefBindings(graph, NODE_REGISTRY, [], ORG)).toEqual([]);
  });
});
