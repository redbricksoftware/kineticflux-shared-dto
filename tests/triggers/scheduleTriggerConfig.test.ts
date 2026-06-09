import { compileScheduleSpec, DEFAULT_SCHEDULE_TRIGGER_CONFIG, type ScheduleSpec } from '../../src/triggers/scheduleTriggerConfig.js';

describe('compileScheduleSpec', () => {
  it('daily at 09:00 -> "0 9 * * *"', () => { expect(compileScheduleSpec({ frequency: 'daily', atTime: '09:00' }).cron).toBe('0 9 * * *'); });
  it('weekly weekdays at 09:00 -> "0 9 * * 1,2,3,4,5"', () => { const { cron } = compileScheduleSpec({ frequency: 'weekly', atTime: '09:00', daysOfWeek: ['MON', 'TUE', 'WED', 'THU', 'FRI'] }); expect(cron).toBe('0 9 * * 1,2,3,4,5'); });
  it('every 5 minutes -> "*/5 * * * *"', () => { expect(compileScheduleSpec({ frequency: 'minutes', interval: 5 }).cron).toBe('*/5 * * * *'); });
  it('hourly every 2h at minute 30 -> "30 */2 * * *"', () => { expect(compileScheduleSpec({ frequency: 'hourly', interval: 2, atTime: '00:30' }).cron).toBe('30 */2 * * *'); });
  it('monthly on the 1st at 06:00 -> "0 6 1 * *"', () => { expect(compileScheduleSpec({ frequency: 'monthly', dayOfMonth: 1, atTime: '06:00' }).cron).toBe('0 6 1 * *'); });
  it('rejects an out-of-range time', () => { expect(() => compileScheduleSpec({ frequency: 'daily', atTime: '25:00' } as ScheduleSpec)).toThrow(); });
  it('DEFAULT config is structured SKIP daily', () => { expect(DEFAULT_SCHEDULE_TRIGGER_CONFIG.overlapPolicy).toBe('SKIP'); expect(DEFAULT_SCHEDULE_TRIGGER_CONFIG.mode).toBe('structured'); });
});
