// Canonical frequency list. DTO-ARCH-011/BUG-007/QUAL-005: ScheduleSpecDTO
// (triggerCreate.dto.ts) used to hand-maintain its own whitelist that omitted
// 'seconds' and drifted from this list — import SCHEDULE_FREQUENCY_VALUES
// from here rather than redeclaring it.
export const SCHEDULE_FREQUENCY_VALUES = ['seconds', 'minutes', 'hourly', 'daily', 'weekly', 'monthly'] as const;
export type ScheduleFrequency = (typeof SCHEDULE_FREQUENCY_VALUES)[number];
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
  // DTO-BUG-021: floor FIRST, then clamp to a >= 1 minimum. The old
  // `spec.interval > 0 ? Math.floor(spec.interval) : 1` let a fractional value
  // in (0, 1) — e.g. 0.5 — pass the `> 0` guard and then floor to 0, yielding
  // an invalid `*/0` cron that only failed later with a confusing parse error.
  const floored = Math.floor(spec.interval ?? 0);
  const interval = floored >= 1 ? floored : 1;
  switch (spec.frequency) {
    case 'seconds': {
      // Sub-minute cadence → 6-field cron. Clamp to 1..59 (a `*/60` seconds field
      // is degenerate). Even spacing is NOT enforced here — an uneven interval
      // whose real min-gap dips below the org floor is rejected uniformly by
      // svc's validateScheduleFloor.
      const n = Math.min(interval, 59);
      return { cron: `*/${n} * * * * *` };
    }
    case 'minutes':
      // The minutes cron field only has 60 slots (0-59); a step beyond that
      // (e.g. */90) is not rejected by any cron engine — it silently wraps to
      // "minute 0 only", i.e. hourly, not "every 90 minutes". Reject rather
      // than silently changing the requested cadence.
      if (interval > 59) {
        throw new Error(`interval ${interval} exceeds the minutes field range (max 59)`);
      }
      return { cron: `*/${interval} * * * *` };
    case 'hourly': {
      const { minute } = parseTime(spec.atTime ?? '00:00');
      // Same class of bug as 'minutes': the hours field only has 24 slots.
      if (interval > 23) {
        throw new Error(`interval ${interval} exceeds the hourly field range (max 23)`);
      }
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
