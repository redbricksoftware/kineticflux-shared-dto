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
  it('seconds clamps an interval >= 60 down to 59', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 120 }).cron).toBe('*/59 * * * * *'); });
  it('seconds with no interval -> every 1 second "*/1 * * * * *"', () => { expect(compileScheduleSpec({ frequency: 'seconds' }).cron).toBe('*/1 * * * * *'); });
  it('seconds floors a fractional interval', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 15.7 }).cron).toBe('*/15 * * * * *'); });
  it('seconds with interval 0 -> every 1 second "*/1 * * * * *"', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 0 }).cron).toBe('*/1 * * * * *'); });

  // DTO-BUG-021: a fractional interval in (0, 1) used to pass the `> 0` guard
  // then floor to 0, yielding an invalid `*/0`. It must clamp to the 1 minimum.
  it('seconds with fractional interval 0.5 -> "*/1 * * * * *" (not */0)', () => { expect(compileScheduleSpec({ frequency: 'seconds', interval: 0.5 }).cron).toBe('*/1 * * * * *'); });
  it('minutes with fractional interval 0.5 -> "*/1 * * * *" (not */0)', () => { expect(compileScheduleSpec({ frequency: 'minutes', interval: 0.5 }).cron).toBe('*/1 * * * *'); });

  // DTO-BUG-006: minutes/hourly steps beyond the cron field range degenerate
  // to a different (wrong) cadence instead of being rejected.
  it('minutes interval within range compiles normally', () => { expect(compileScheduleSpec({ frequency: 'minutes', interval: 59 }).cron).toBe('*/59 * * * *'); });
  it('minutes interval of 90 throws instead of silently degenerating to hourly', () => { expect(() => compileScheduleSpec({ frequency: 'minutes', interval: 90 })).toThrow(/exceeds the minutes field range/); });
  it('hourly interval within range compiles normally', () => { expect(compileScheduleSpec({ frequency: 'hourly', interval: 23, atTime: '00:15' }).cron).toBe('15 */23 * * *'); });
  it('hourly interval of 30 throws instead of silently degenerating to daily', () => { expect(() => compileScheduleSpec({ frequency: 'hourly', interval: 30 })).toThrow(/exceeds the hourly field range/); });
});
