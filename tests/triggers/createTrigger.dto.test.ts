import 'reflect-metadata';
import { validateSync } from 'class-validator';
import { plainToInstance } from 'class-transformer';
import { CreateTriggerDTO, ScheduleTriggerConfigDTO, UpdateTriggerDTO } from '../../src/triggers/triggerCreate.dto.js';
import { TriggerKindENUM } from '../../src/shared/enums/trigger.enum.js';

function validate(payload: Record<string, unknown>) {
  return validateSync(plainToInstance(CreateTriggerDTO, payload));
}

function validateScheduleConfig(payload: Record<string, unknown>) {
  return validateSync(plainToInstance(ScheduleTriggerConfigDTO, payload));
}

describe('CreateTriggerDTO — config conditional requirement (N14)', () => {
  it('WEBHOOK kind without config FAILS validation', () => {
    const errors = validate({ vertexId: 'v1', kind: TriggerKindENUM.WEBHOOK });
    expect(errors.length).toBeGreaterThan(0);
    const configError = errors.find((e) => e.property === 'config');
    expect(configError).toBeDefined();
  });

  it('WEBHOOK kind with config passes validation', () => {
    const errors = validate({
      vertexId: 'v1',
      kind: TriggerKindENUM.WEBHOOK,
      config: {},
    });
    expect(errors).toHaveLength(0);
  });

  // shared-dto-17-F1 / TS-shared-dto-F1: scheduleConfig is REQUIRED for SCHEDULE kind
  // (added by the scheduled-flow-runs commits). Mirror the WEBHOOK pattern.
  it('SCHEDULE kind without scheduleConfig FAILS validation', () => {
    const errors = validate({ vertexId: 'v1', kind: TriggerKindENUM.SCHEDULE });
    expect(errors.length).toBeGreaterThan(0);
    const scheduleConfigError = errors.find((e) => e.property === 'scheduleConfig');
    expect(scheduleConfigError).toBeDefined();
    expect(Object.keys(scheduleConfigError?.constraints ?? {})).toContain('isNotEmpty');
  });

  it('SCHEDULE kind with scheduleConfig passes validation', () => {
    const errors = validate({
      vertexId: 'v1',
      kind: TriggerKindENUM.SCHEDULE,
      scheduleConfig: { mode: 'structured', spec: { frequency: 'daily' } },
    });
    expect(errors).toHaveLength(0);
  });

  // DTO-ARCH-011/BUG-007/QUAL-005: frequency: 'seconds' is a shipped feature
  // (sub-minute schedules, O3-schedule v2) that ScheduleSpecDTO's whitelist
  // used to reject with a 400 even though compileScheduleSpec fully supports it.
  it('SCHEDULE kind with frequency "seconds" passes validation', () => {
    const errors = validate({
      vertexId: 'v1',
      kind: TriggerKindENUM.SCHEDULE,
      scheduleConfig: { mode: 'structured', spec: { frequency: 'seconds', interval: 30 } },
    });
    expect(errors).toHaveLength(0);
  });

  it('MANUAL kind without config passes validation', () => {
    const errors = validate({ vertexId: 'v1', kind: TriggerKindENUM.MANUAL });
    expect(errors).toHaveLength(0);
  });
});

// shared-dto-13-F1: ScheduleTriggerConfigDTO timezone + cron validation.
// Previously zero test coverage; the IsIanaTimezoneConstraint defect (UTC rejected)
// would have been caught immediately had these cases existed.
describe('ScheduleTriggerConfigDTO — timezone validation (shared-dto-13-F1)', () => {
  it.each(['UTC', 'GMT', 'Etc/UTC', 'America/New_York', 'Europe/London', 'Asia/Tokyo'])(
    'accepts valid timezone: %s',
    (tz) => {
      const errors = validateScheduleConfig({ mode: 'structured', timezone: tz });
      expect(errors.filter((e) => e.property === 'timezone')).toHaveLength(0);
    },
  );

  it.each(['Not/AZone', 'Mars/Phobos', 'INVALID', 'UTC+99'])(
    'rejects invalid timezone: %s',
    (tz) => {
      const errors = validateScheduleConfig({ mode: 'structured', timezone: tz });
      const tzErrors = errors.filter((e) => e.property === 'timezone');
      expect(tzErrors.length).toBeGreaterThan(0);
      expect(Object.keys(tzErrors[0]?.constraints ?? {})).toContain('isIanaTimezone');
    },
  );

  it('accepts omitted timezone (optional)', () => {
    const errors = validateScheduleConfig({ mode: 'structured' });
    expect(errors.filter((e) => e.property === 'timezone')).toHaveLength(0);
  });
});

describe('ScheduleTriggerConfigDTO — cron validation (shared-dto-13-F1)', () => {
  it.each(['0 9 * * *', '*/5 * * * *', '0 0 1 1 *', '30 6 * * 1,5'])(
    'accepts valid cron expression: %s',
    (cron) => {
      const errors = validateScheduleConfig({ mode: 'cron', cron });
      expect(errors.filter((e) => e.property === 'cron')).toHaveLength(0);
    },
  );

  it('requires cron when mode === cron (isNotEmpty)', () => {
    const errors = validateScheduleConfig({ mode: 'cron' });
    const cronErrors = errors.filter((e) => e.property === 'cron');
    expect(cronErrors.length).toBeGreaterThan(0);
    expect(Object.keys(cronErrors[0]?.constraints ?? {})).toContain('isNotEmpty');
  });

  it.each(['not a cron', '* * * *', 'every day', '0 9 * * * *'])(
    'rejects malformed cron: %s',
    (cron) => {
      const errors = validateScheduleConfig({ mode: 'cron', cron });
      const cronErrors = errors.filter((e) => e.property === 'cron');
      expect(cronErrors.length).toBeGreaterThan(0);
    },
  );

  // DTO-BUG-022: legitimate vendor cron syntax (range-with-step, list-of-steps,
  // and weekday/month NAME tokens) must be accepted, not 400-rejected.
  it.each(['0 9-17/2 * * MON-FRI', '1-5/2 * * * *', '0 0 1 JAN *', '*/15,45 * * * *'])(
    'accepts power-user cron syntax: %s',
    (cron) => {
      const errors = validateScheduleConfig({ mode: 'cron', cron });
      expect(errors.filter((e) => e.property === 'cron')).toHaveLength(0);
    },
  );

  // DTO-SEC-024: a step-zero cron (`*/0`, `1-5/0`) is a divide-by-zero that
  // throws in common cron parsers — reject it at the DTO layer.
  it.each(['*/0 * * * *', '0 */0 * * *', '1-5/0 * * * *'])(
    'rejects step-zero cron: %s',
    (cron) => {
      const errors = validateScheduleConfig({ mode: 'cron', cron });
      expect(errors.filter((e) => e.property === 'cron').length).toBeGreaterThan(0);
    },
  );

  it('accepts omitted cron when mode !== cron (optional)', () => {
    const errors = validateScheduleConfig({ mode: 'structured' });
    expect(errors.filter((e) => e.property === 'cron')).toHaveLength(0);
  });
});

it('a PATCH has no schedule: the step of the flow has it, so one is refused and not passed over (shared-dto-019-02)', () => {
  const errors = validateSync(plainToInstance(UpdateTriggerDTO, { name: 'n', scheduleConfig: { mode: 'cron', cron: '0 6 * * *', timezone: 'UTC' } }), { whitelist: true, forbidNonWhitelisted: true });
  expect(errors.map(({ property }) => property)).toEqual(['scheduleConfig']);
});
