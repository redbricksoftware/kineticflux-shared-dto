import type { ComponentManifestDTO } from '../../src/components/component.dto.js';
import { secretInputsOf } from '../../src/flow-graph/secretInputs.js';

const manifestById = new Map([
  ['x.http', { inputs: [{ type: 'SECRET', name: 'token' }, { type: 'SECRET_FILE', name: 'cert' }, { type: 'STRING', name: 'url' }, { type: 'SECRET', name: 'hidden', activeWhen: { mode: 'b' } }] }],
] as unknown as [string, ComponentManifestDTO][]);
const node = (id: string, data: unknown, type = 'component') => ({ id, type, data });

describe('secretInputsOf', () => {
  it('finds the secret fields by their declaration', () => {
    const graph = { nodes: [node('a', { componentId: 'x.http', token: 'id-1', cert: 'id-2', url: 'id-3' })] };
    expect(secretInputsOf(graph, manifestById)).toEqual([
      { nodeId: 'a', inputName: 'token', secretRefId: 'id-1' },
      { nodeId: 'a', inputName: 'cert', secretRefId: 'id-2' },
    ]);
  });

  it('counts a field that the settings hide', () => {
    expect(secretInputsOf({ nodes: [node('a', { componentId: 'x.http', mode: 'a', hidden: 'id-1' })] }, manifestById)).toHaveLength(1);
  });

  it.each([
    ['another kind of node', node('a', { componentId: 'x.http', token: 'id-1' }, 'note')],
    ['an unknown component', node('a', { componentId: 'x.other', token: 'id-1' })],
    ['a component id that is not a text', node('a', { componentId: 7, token: 'id-1' })],
    ['an empty field', node('a', { componentId: 'x.http', token: '' })],
    ['something else than a text', node('a', { componentId: 'x.http', token: { ref: 'id-1' } })],
    ['a node without data', node('a', undefined)],
  ])('finds nothing in %s', (_what, only) => {
    expect(secretInputsOf({ nodes: [only] }, manifestById)).toEqual([]);
  });

  it('takes a graph without nodes', () => {
    expect(secretInputsOf({}, manifestById)).toEqual([]);
  });
});
