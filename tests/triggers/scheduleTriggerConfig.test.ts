import { compileScheduleSpec, DEFAULT_SCHEDULE_TRIGGER_CONFIG, type ScheduleSpec } from '../../src/triggers/scheduleTriggerConfig.js';

describe('compileScheduleSpec', () => {
  it('daily at 09:00 -> "0 9 * * *"', () => { expect(compileScheduleSpec({ frequency: 'daily', atTime: '09:00' }).cron).toBe('0 9 * * *'); });
  it('weekly weekdays at 09:00 -> "0 9 * * 1,2,3,4,5"', () => { const { cron } = compileScheduleSpec({ frequency: 'weekly', atTime: '09:00', daysOfWeek: ['MON', 'TUE', 'WED', 'THU', 'FRI'] }); expect(cron).toBe('0 9 * * 1,2,3,4,5'); });
  it('every 5 minutes -> "*/5 * * * *"', () => { expect(compileScheduleSpec({ frequency: 'minutes', interval: 5 }).cron).toBe('*/5 * * * *'); });
  it('hourly every 2h at minute 30 -> "30 */2 * * *"', () => { expect(compileScheduleSpec({ frequency: 'hourly', interval: 2, atTime: '00:30' }).cron).toBe('30 */2 * * *'); });
  it('monthly on the 1st at 06:00 -> "0 6 1 * *"', () => { expect(compileScheduleSpec({ frequency: 'monthly', dayOfMonth: 1, atTime: '06:00' }).cron).toBe('0 6 1 * *'); });
  it('rejects an out-of-range time', () => { expect(() => compileScheduleSpec({ frequency: 'daily', atTime: '25:00' } as ScheduleSpec)).toThrow(); });
  it('DEFAULT config is structured SKIP daily', () => { expect(DEFAULT_SCHEDULE_TRIGGER_CONFIG.overlapPolicy).toBe('SKIP'); expect(DEFAULT_SCHEDULE_TRIGGER_CONFIG.mode).toBe('structured'); });
  it('weekly single day ["SUN"] at 09:00 -> "0 9 * * 0"', () => { expect(compileScheduleSpec({ frequency: 'weekly', atTime: '09:00', daysOfWeek: ['SUN'] }).cron).toBe('0 9 * * 0'); });
  it('weekly unsorted ["FRI","MON"] at 09:00 -> "0 9 * * 1,5"', () => { expect(compileScheduleSpec({ frequency: 'weekly', atTime: '09:00', daysOfWeek: ['FRI', 'MON'] }).cron).toBe('0 9 * * 1,5'); });
  it('daily with atTime omitted -> "0 0 * * *" (midnight default)', () => { expect(compileScheduleSpec({ frequency: 'daily' }).cron).toBe('0 0 * * *'); });
  it('monthly with dayOfMonth omitted -> defaults to day 1', () => { expect(compileScheduleSpec({ frequency: 'monthly', atTime: '06:00' }).cron).toBe('0 6 1 * *'); });
  it('DEFAULT spec compiles to DEFAULT cron', () => { expect(compileScheduleSpec(DEFAULT_SCHEDULE_TRIGGER_CONFIG.spec!).cron).toBe(DEFAULT_SCHEDULE_TRIGGER_CONFIG.cron); });
  it('every 30 seconds -> "*/30 * * * * *" (6-field cron)', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 30 }).cron).toBe('*/30 * * * * *'); });
  it('seconds with no interval -> every 1 second "*/1 * * * * *"', () => { expect(compileScheduleSpec({ frequency: 'seconds' }).cron).toBe('*/1 * * * * *'); });
  it('seconds floors a fractional interval', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 15.7 }).cron).toBe('*/15 * * * * *'); });
  it('seconds with interval 0 -> every 1 second "*/1 * * * * *"', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 0 }).cron).toBe('*/1 * * * * *'); });

  // DTO-BUG-021: a fractional interval in (0, 1) used to pass the `> 0` guard
  // then floor to 0, yielding an invalid `*/0`. It must clamp to the 1 minimum.
  it('seconds with fractional interval 0.5 -> "*/1 * * * * *" (not */0)', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 0.5 }).cron).toBe('*/1 * * * * *'); });
  it('minutes with fractional interval 0.5 -> "*/1 * * * *" (not */0)', () => { expect(compileScheduleSpec({ frequency: 'minutes', interval: 0.5 }).cron).toBe('*/1 * * * *'); });

  // DTO-BUG-006: minutes/hourly steps beyond the cron field range degenerate
  // to a different (wrong) cadence instead of being rejected.
  it('intervals that divide the field compile', () => { expect(compileScheduleSpec({ frequency: 'minutes', interval: 30 }).cron).toBe('*/30 * * * *'); expect(compileScheduleSpec({ frequency: 'hourly', interval: 12, atTime: '00:15' }).cron).toBe('15 */12 * * *'); });
  // A step that does not divide its field gives uneven gaps: every 45 minutes was :00, :45, :00.
  it.each<[ScheduleSpec['frequency'], number]>([['seconds', 45], ['seconds', 60], ['seconds', 120], ['minutes', 45], ['minutes', 59], ['minutes', 60], ['minutes', 90], ['hourly', 5], ['hourly', 23], ['hourly', 24], ['hourly', 30]])('%s, every %i: refused, as it would not be even (shared-dto-019-01)', (frequency, interval) => {
    expect(() => compileScheduleSpec({ frequency, interval })).toThrow(/evenly\. Use one of 1, 2, 3, 4/);
  });
});
