/**
 * UpdateTemplateDTO.graph whole-graph size cap (templateenti-1-2).
 *
 * Template routes are NOT in svc's WEBHOOK_INGRESS_PREFIXES, so a >1 MB body
 * 413s at the express GLOBAL_JSON_BODY_LIMIT parser BEFORE class-validator runs.
 * The prior `@MaxJsonSize(2 MB)` on `graph` was therefore dead — it advertised a
 * 2 MB ceiling that could never be honored. It is now aligned to the shared
 * `GRAPH_PAYLOAD_MAX_JSON_BYTES` (1 MB, == the global body limit), the same
 * constant flow `data` uses, so the advertised cap matches the enforced one.
 *
 * Mutation check: reverting the cap to 2 MB lets the ~1.28 MB graph below pass,
 * reddening the "rejects a graph over 1 MB" assertion.
 */
import 'reflect-metadata';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';
import { UpdateTemplateDTO } from '../../src/templates/template.entity.js';
import { GRAPH_PAYLOAD_MAX_JSON_BYTES } from '../../src/templates/graphPayload.dto.js';

// Each node blob stays under any per-node concern; five of them serialize to
// ~1.28 MB total — over the 1 MB cap, under the old dead 2 MB cap — isolating the
// whole-graph MaxJsonSize rule. Node/edge counts stay within GraphPayloadDTO's
// ArrayMaxSize limits so nested validation does not mask the size violation.
const perNodeBlob = 'x'.repeat(250 * 1024);

function buildDTO(nodeCount: number): UpdateTemplateDTO {
  const nodes = Array.from({ length: nodeCount }, (_, i) => ({
    id: `n${i}`,
    position: { x: 0, y: 0 },
    data: { blob: perNodeBlob },
  }));
  return plainToInstance(UpdateTemplateDTO, {
    graph: { nodes, edges: [] },
    lockVersion: 1,
    name: 'Big template',
  });
}

/** The maxJsonSize violation on the `graph` property, if any. */
async function graphSizeError(dto: UpdateTemplateDTO): Promise<boolean> {
  const errs = await validate(dto);
  return errs.some((e) => e.property === 'graph' && e.constraints?.maxJsonSize !== undefined);
}

describe('UpdateTemplateDTO.graph — whole-graph MaxJsonSize cap (templateenti-1-2)', () => {
  it('is aligned to the shared 1 MB graph-payload ceiling', () => {
    expect(GRAPH_PAYLOAD_MAX_JSON_BYTES).toBe(1 * 1024 * 1024);
  });

  it('rejects a graph whose serialized JSON exceeds 1 MB', async () => {
    // 5 × 250 KB ≈ 1.28 MB serialized — over 1 MB, under the old 2 MB cap.
    expect(await graphSizeError(buildDTO(5))).toBe(true);
  });

  it('accepts a graph comfortably under 1 MB', async () => {
    // 1 × 250 KB ≈ 0.25 MB serialized.
    expect(await graphSizeError(buildDTO(1))).toBe(false);
  });
});
