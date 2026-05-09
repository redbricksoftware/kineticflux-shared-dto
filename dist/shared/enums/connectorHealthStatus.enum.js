"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConnectorHealthStatusENUM = void 0;
/**
 * Health-band classification for a single connector vendor.
 *
 *   HEALTHY  — error rate < 1% over the window AND total > 0.
 *   DEGRADED — 1% <= error rate < 10%.
 *   ERROR    — error rate >= 10%, or most-recent terminal run is FAILED.
 *   PAUSED   — total = 0 over the window AND no active flow references the vendor.
 */
var ConnectorHealthStatusENUM;
(function (ConnectorHealthStatusENUM) {
    ConnectorHealthStatusENUM["HEALTHY"] = "HEALTHY";
    ConnectorHealthStatusENUM["DEGRADED"] = "DEGRADED";
    ConnectorHealthStatusENUM["ERROR"] = "ERROR";
    ConnectorHealthStatusENUM["PAUSED"] = "PAUSED";
})(ConnectorHealthStatusENUM || (exports.ConnectorHealthStatusENUM = ConnectorHealthStatusENUM = {}));
