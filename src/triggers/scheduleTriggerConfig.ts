export type ScheduleFrequency = 'seconds' | 'minutes' | 'hourly' | 'daily' | 'weekly' | 'monthly';
export type Weekday = 'MON' | 'TUE' | 'WED' | 'THU' | 'FRI' | 'SAT' | 'SUN';
export type OverlapPolicy = 'SKIP' | 'ALLOW';
export type SchedulePriorityTier = 'HIGH' | 'DEFAULT' | 'LOW';

export interface ScheduleSpec {
  frequency: ScheduleFrequency;
  interval?: number;
  atTime?: string;
  daysOfWeek?: Weekday[];
  dayOfMonth?: number;
}

export interface ScheduleTriggerConfig {
  mode: 'structured' | 'cron';
  spec?: ScheduleSpec;
  cron: string;
  timezone: string;
  overlapPolicy: OverlapPolicy;
  priorityTier?: SchedulePriorityTier;
}

export const DEFAULT_SCHEDULE_TRIGGER_CONFIG: ScheduleTriggerConfig = {
  mode: 'structured',
  spec: { frequency: 'daily', atTime: '09:00' },
  cron: '0 9 * * *',
  timezone: 'UTC',
  overlapPolicy: 'SKIP',
};

const WEEKDAY_TO_CRON: Record<Weekday, number> = { SUN: 0, MON: 1, TUE: 2, WED: 3, THU: 4, FRI: 5, SAT: 6 };

function parseTime(atTime: string | undefined): { hour: number; minute: number } {
  const m = /^(\d{1,2}):(\d{2})$/.exec((atTime ?? '00:00').trim());
  if (!m) throw new Error(`Invalid atTime "${atTime}" — expected HH:mm`);
  const hour = Number(m[1]);
  const minute = Number(m[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) throw new Error(`atTime "${atTime}" out of range`);
  return { hour, minute };
}

export function compileScheduleSpec(spec: ScheduleSpec): { cron: string } {
  const interval = spec.interval && spec.interval > 0 ? Math.floor(spec.interval) : 1;
  switch (spec.frequency) {
    case 'seconds': {
      // Sub-minute cadence → 6-field cron. Clamp to 1..59 (a `*/60` seconds field
      // is degenerate). Even spacing is NOT enforced here — an uneven interval
      // whose real min-gap dips below the org floor is rejected uniformly by
      // svc's validateScheduleFloor.
      const n = spec.interval && spec.interval > 0 ? Math.min(Math.floor(spec.interval), 59) : 1;
      return { cron: `*/${n} * * * * *` };
    }
    case 'minutes':
      return { cron: `*/${interval} * * * *` };
    case 'hourly': {
      const { minute } = parseTime(spec.atTime ?? '00:00');
      return { cron: `${minute} */${interval} * * *` };
    }
    case 'daily': {
      const { hour, minute } = parseTime(spec.atTime);
      return { cron: `${minute} ${hour} * * *` };
    }
    case 'weekly': {
      const { hour, minute } = parseTime(spec.atTime);
      const days = (spec.daysOfWeek && spec.daysOfWeek.length ? spec.daysOfWeek : ['MON'] as Weekday[])
        .map((d) => WEEKDAY_TO_CRON[d]).sort((a, b) => a - b).join(',');
      return { cron: `${minute} ${hour} * * ${days}` };
    }
    case 'monthly': {
      const { hour, minute } = parseTime(spec.atTime);
      const dom = spec.dayOfMonth && spec.dayOfMonth >= 1 && spec.dayOfMonth <= 31 ? Math.floor(spec.dayOfMonth) : 1;
      return { cron: `${minute} ${hour} ${dom} * *` };
    }
    default:
      throw new Error(`Unknown frequency "${String((spec as ScheduleSpec).frequency)}"`);
  }
}
