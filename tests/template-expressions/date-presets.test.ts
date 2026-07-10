import {
  DATE_PRESETS,
  DATE_PRESET_KEYS,
  RESERVED_NOW_REF,
} from '../../src/template-expressions/date-presets.js';

describe('date presets', () => {
  it('reserves the ref name "now"', () => {
    expect(RESERVED_NOW_REF).toBe('now');
  });

  it('carries exactly the 8 spec presets in menu order', () => {
    expect([...DATE_PRESET_KEYS]).toEqual([
      'iso', 'date', 'datestamp', 'datetime', 'timestamp', 'time', 'unix', 'unixms',
    ]);
    expect(Object.keys(DATE_PRESETS).sort()).toEqual([...DATE_PRESET_KEYS].sort());
  });

  it('maps pattern presets to the spec patterns', () => {
    expect(DATE_PRESETS['date']).toEqual({ kind: 'pattern', pattern: 'yyyy-MM-dd' });
    expect(DATE_PRESETS['datestamp']).toEqual({ kind: 'pattern', pattern: 'yyyyMMdd' });
    expect(DATE_PRESETS['datetime']).toEqual({ kind: 'pattern', pattern: 'yyyy-MM-dd HH:mm:ss' });
    expect(DATE_PRESETS['timestamp']).toEqual({ kind: 'pattern', pattern: 'yyyyMMdd_HHmmss' });
    expect(DATE_PRESETS['time']).toEqual({ kind: 'pattern', pattern: 'HH:mm:ss' });
  });

  it('special-cases iso/unix/unixms (not Luxon patterns)', () => {
    expect(DATE_PRESETS['iso']).toEqual({ kind: 'iso' });
    expect(DATE_PRESETS['unix']).toEqual({ kind: 'unix' });
    expect(DATE_PRESETS['unixms']).toEqual({ kind: 'unixms' });
  });
});
