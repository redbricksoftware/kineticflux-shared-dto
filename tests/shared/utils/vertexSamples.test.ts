import {
  EffectiveSampleSourceENUM,
  MAX_VERTEX_SAMPLES,
  SamplePolicyENUM,
  VERTEX_SAMPLE_OUTPUTS_KEY,
  VertexSampleSourceENUM,
} from '../../../src/components/component-sample.dto.js';
import {
  effectiveSamples,
  mergedShapesByOutput,
  primarySampleOutputName,
  readVertexSamples,
  validateVertexSamples,
} from '../../../src/shared/utils/vertexSamples.js';

const systemManifest = {
  sampleOutputs: [{ label: 'New Hire', outputName: 'output_data', data: { event_type: 'New Hire' } }],
};

const vertexSample = {
  label: 'My payload',
  outputName: 'output_data',
  data: { event_type: 'Rehire' },
  source: VertexSampleSourceENUM.USER_PASTED,
};

describe('readVertexSamples', () => {
  it('returns [] for missing / malformed data', () => {
    expect(readVertexSamples(undefined)).toEqual([]);
    expect(readVertexSamples({})).toEqual([]);
    expect(readVertexSamples({ [VERTEX_SAMPLE_OUTPUTS_KEY]: 'nope' })).toEqual([]);
  });

  it('drops individually-malformed entries but keeps the valid ones', () => {
    const samples = readVertexSamples({
      [VERTEX_SAMPLE_OUTPUTS_KEY]: [vertexSample, { label: '', data: {}, source: 'USER_PASTED' }, { nope: 1 }],
    });
    expect(samples).toHaveLength(1);
    expect(samples[0]?.label).toBe('My payload');
  });
});

describe('validateVertexSamples', () => {
  it('accepts an in-cap array', () => {
    const res = validateVertexSamples([vertexSample]);
    expect(res.ok).toBe(true);
  });

  it('rejects a non-array', () => {
    expect(validateVertexSamples({})).toEqual({ ok: false, code: 'NOT_ARRAY' });
  });

  it('rejects over-count', () => {
    const many = Array.from({ length: MAX_VERTEX_SAMPLES + 1 }, () => vertexSample);
    expect(validateVertexSamples(many)).toEqual({ ok: false, code: 'TOO_MANY' });
  });

  it('rejects an over-size sample and reports its index + byte size', () => {
    const big = { ...vertexSample, data: { blob: 'x'.repeat(17 * 1024) } };
    const res = validateVertexSamples([vertexSample, big]);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe('SAMPLE_TOO_LARGE');
      expect(res.index).toBe(1);
      expect(res.bytes).toBeGreaterThan(16 * 1024);
    }
  });

  it('rejects a malformed entry and reports its index', () => {
    const res = validateVertexSamples([{ label: 'x', data: {}, source: 'BOGUS' }]);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.code).toBe('MALFORMED');
      expect(res.index).toBe(0);
    }
  });
});

describe('effectiveSamples', () => {
  it('returns system samples when the vertex has none', () => {
    const out = effectiveSamples({}, systemManifest);
    expect(out).toHaveLength(1);
    expect(out[0]?.source).toBe(EffectiveSampleSourceENUM.SYSTEM);
    expect(out[0]?.label).toBe('New Hire');
  });

  it('vertex samples win over system samples under USER_ALLOWED', () => {
    const out = effectiveSamples(
      { [VERTEX_SAMPLE_OUTPUTS_KEY]: [vertexSample] },
      { ...systemManifest, samplePolicy: SamplePolicyENUM.USER_ALLOWED },
    );
    expect(out).toHaveLength(1);
    expect(out[0]?.label).toBe('My payload');
    expect(out[0]?.source).toBe(EffectiveSampleSourceENUM.USER_PASTED);
  });

  it('undefined policy behaves as USER_ALLOWED', () => {
    const out = effectiveSamples({ [VERTEX_SAMPLE_OUTPUTS_KEY]: [vertexSample] }, systemManifest);
    expect(out[0]?.label).toBe('My payload');
  });

  it('SYSTEM_ONLY ignores vertex samples entirely', () => {
    const out = effectiveSamples(
      { [VERTEX_SAMPLE_OUTPUTS_KEY]: [vertexSample] },
      { ...systemManifest, samplePolicy: SamplePolicyENUM.SYSTEM_ONLY },
    );
    expect(out).toHaveLength(1);
    expect(out[0]?.label).toBe('New Hire');
    expect(out[0]?.source).toBe(EffectiveSampleSourceENUM.SYSTEM);
  });

  it('maps CAPTURED_RUN provenance through', () => {
    const captured = {
      label: 'From run',
      data: { a: 1 },
      source: VertexSampleSourceENUM.CAPTURED_RUN,
      capturedFromRunId: 'run-1',
      capturedAt: '2026-07-25T10:00:00.000Z',
    };
    const out = effectiveSamples({ [VERTEX_SAMPLE_OUTPUTS_KEY]: [captured] }, undefined);
    expect(out[0]?.source).toBe(EffectiveSampleSourceENUM.CAPTURED_RUN);
    expect(out[0]?.capturedFromRunId).toBe('run-1');
    expect(out[0]?.capturedAt).toBe('2026-07-25T10:00:00.000Z');
  });

  it('returns [] when neither side has samples', () => {
    expect(effectiveSamples({}, {})).toEqual([]);
    expect(effectiveSamples(undefined, undefined)).toEqual([]);
  });
});

describe('primarySampleOutputName + mergedShapesByOutput', () => {
  it('primary output is the first declared output', () => {
    expect(primarySampleOutputName([{ name: 'output_data' }, { name: '__error__' }])).toBe('output_data');
    expect(primarySampleOutputName([])).toBeUndefined();
    expect(primarySampleOutputName(undefined)).toBeUndefined();
  });

  it('groups samples by output name and merges each group into one shape', () => {
    const shapes = mergedShapesByOutput(
      [
        { label: 'a', outputName: 'body', data: { id: 1 }, source: EffectiveSampleSourceENUM.SYSTEM },
        { label: 'b', outputName: 'body', data: { id: 2, extra: 'x' }, source: EffectiveSampleSourceENUM.SYSTEM },
        { label: 'c', data: { other: true }, source: EffectiveSampleSourceENUM.SYSTEM },
      ],
      'primary',
    );
    expect(Object.keys(shapes).sort()).toEqual(['body', 'primary']);
    expect(shapes.body?.children?.id?.types).toEqual(['number']);
    expect(shapes.body?.children?.extra?.optional).toBe(true);
    expect(shapes.primary?.children?.other?.types).toEqual(['boolean']);
  });

  // `outputName` is user-controlled on vertex samples, so it reaches the result
  // map as a key — same Object.prototype-setter hazard as the children maps.
  it('keys a __proto__ output name without corrupting the result map', () => {
    const shapes = mergedShapesByOutput(
      [{ label: 'a', outputName: '__proto__', data: { id: 1 }, source: EffectiveSampleSourceENUM.SYSTEM }],
      undefined,
    );
    expect(Object.keys(shapes)).toEqual(['__proto__']);
    expect(shapes.body).toBeUndefined();
  });

  it('drops samples with no outputName when there is no default', () => {
    const shapes = mergedShapesByOutput(
      [{ label: 'a', data: { id: 1 }, source: EffectiveSampleSourceENUM.SYSTEM }],
      undefined,
    );
    expect(shapes).toEqual({});
  });
});
