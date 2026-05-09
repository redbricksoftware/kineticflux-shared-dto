"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimeRangeENUM = void 0;
/**
 * Time-range selector for the integration dashboard. Each value is translated
 * by the svc layer into a (rangeStart, rangeEnd, bucketSize) triple — see
 * `dashboardWindow.util.ts`.
 */
var TimeRangeENUM;
(function (TimeRangeENUM) {
    TimeRangeENUM["LAST_1H"] = "LAST_1H";
    TimeRangeENUM["LAST_24H"] = "LAST_24H";
    TimeRangeENUM["LAST_7D"] = "LAST_7D";
    TimeRangeENUM["LAST_30D"] = "LAST_30D";
})(TimeRangeENUM || (exports.TimeRangeENUM = TimeRangeENUM = {}));
