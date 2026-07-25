import {
  EffectiveSampleSourceENUM,
  MAX_VERTEX_SAMPLES,
  MAX_VERTEX_SAMPLE_BYTES,
  SamplePolicyENUM,
  VERTEX_SAMPLE_OUTPUTS_KEY,
  VertexSampleSourceENUM,
} from '../../src/components/component-sample.dto.js';
import { GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES } from '../../src/runs/flow.entity.js';
import * as enumsBarrel from '../../src/shared/enums/index.js';

describe('component-sample DTO surface', () => {
  it('declares the two policy values', () => {
    expect(SamplePolicyENUM.USER_ALLOWED).toBe('USER_ALLOWED');
    expect(SamplePolicyENUM.SYSTEM_ONLY).toBe('SYSTEM_ONLY');
    expect(Object.keys(SamplePolicyENUM)).toHaveLength(2);
  });

  it('declares the two vertex-sample sources', () => {
    expect(VertexSampleSourceENUM.USER_PASTED).toBe('USER_PASTED');
    expect(VertexSampleSourceENUM.CAPTURED_RUN).toBe('CAPTURED_RUN');
    expect(Object.keys(VertexSampleSourceENUM)).toHaveLength(2);
  });

  it('declares the three effective-sample sources (system + the two vertex sources)', () => {
    expect(EffectiveSampleSourceENUM.SYSTEM).toBe('SYSTEM');
    expect(EffectiveSampleSourceENUM.USER_PASTED).toBe(VertexSampleSourceENUM.USER_PASTED);
    expect(EffectiveSampleSourceENUM.CAPTURED_RUN).toBe(VertexSampleSourceENUM.CAPTURED_RUN);
  });

  it('reserves a double-underscore graph key', () => {
    expect(VERTEX_SAMPLE_OUTPUTS_KEY).toBe('__sampleOutputs');
    expect(VERTEX_SAMPLE_OUTPUTS_KEY.startsWith('__')).toBe(true);
  });

  it('caps fit inside the per-node graph payload ceiling', () => {
    expect(MAX_VERTEX_SAMPLES).toBe(10);
    expect(MAX_VERTEX_SAMPLE_BYTES).toBe(16384);
    expect(MAX_VERTEX_SAMPLES * MAX_VERTEX_SAMPLE_BYTES).toBeLessThan(GRAPH_PAYLOAD_MAX_NODE_DATA_BYTES);
  });

  it('re-exports the sample enums + caps through the enums barrel (web import surface)', () => {
    expect(enumsBarrel.SamplePolicyENUM).toBe(SamplePolicyENUM);
    expect(enumsBarrel.VertexSampleSourceENUM).toBe(VertexSampleSourceENUM);
    expect(enumsBarrel.EffectiveSampleSourceENUM).toBe(EffectiveSampleSourceENUM);
    expect(enumsBarrel.VERTEX_SAMPLE_OUTPUTS_KEY).toBe(VERTEX_SAMPLE_OUTPUTS_KEY);
    expect(enumsBarrel.MAX_VERTEX_SAMPLES).toBe(MAX_VERTEX_SAMPLES);
    expect(enumsBarrel.MAX_VERTEX_SAMPLE_BYTES).toBe(MAX_VERTEX_SAMPLE_BYTES);
  });
});
