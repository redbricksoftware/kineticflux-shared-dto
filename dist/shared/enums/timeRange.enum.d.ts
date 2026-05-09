/**
 * Time-range selector for the integration dashboard. Each value is translated
 * by the svc layer into a (rangeStart, rangeEnd, bucketSize) triple — see
 * `dashboardWindow.util.ts`.
 */
export declare enum TimeRangeENUM {
    LAST_1H = "LAST_1H",
    LAST_24H = "LAST_24H",
    LAST_7D = "LAST_7D",
    LAST_30D = "LAST_30D"
}
