export declare const SCHEDULE_FREQUENCY_VALUES: readonly ['seconds', 'minutes', 'hourly', 'daily', 'weekly', 'monthly'];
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
export declare const DEFAULT_SCHEDULE_TRIGGER_CONFIG: ScheduleTriggerConfig;
export declare function compileScheduleSpec(spec: ScheduleSpec): {
    cron: string;
};
