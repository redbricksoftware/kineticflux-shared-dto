"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RunnerCapabilityENUM = void 0;
/**
 * Capabilities a runner may report at registration / heartbeat time.
 *
 * Currently mirrors `DestinationKindENUM` values. Kept as a separate enum so
 * future runner capabilities that are not destination kinds (e.g. GPU_INFERENCE,
 * BROWSER_AUTOMATION) have a home without colliding with destination semantics.
 *
 * Stored as a jsonb array on `Runner.capabilitiesJson`.
 *
 * See: `meta/docs/superpowers/specs/2026-05-08-artifact-storage-design.md` §3
 */
var RunnerCapabilityENUM;
(function (RunnerCapabilityENUM) {
    RunnerCapabilityENUM["S3"] = "S3";
    RunnerCapabilityENUM["SFTP"] = "SFTP";
    RunnerCapabilityENUM["LOCAL_FS"] = "LOCAL_FS";
})(RunnerCapabilityENUM || (exports.RunnerCapabilityENUM = RunnerCapabilityENUM = {}));
