"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrgVaultStatusENUM = void 0;
var OrgVaultStatusENUM;
(function (OrgVaultStatusENUM) {
    OrgVaultStatusENUM["UNINITIALIZED"] = "UNINITIALIZED";
    OrgVaultStatusENUM["ACTIVE"] = "ACTIVE";
    OrgVaultStatusENUM["LOCKED"] = "LOCKED";
    /**
     * The Postgres `organization_vaults` row exists with a `transitKeyName` that
     * Vault no longer knows about — typically because Vault's storage was wiped
     * in dev (`docker volume rm vault-data`). The row is structurally healthy
     * but every Transit operation against it 404s, and any PHASE2 `secret_refs`
     * encrypted under its dropped KEK are un-decryptable.
     *
     * Set by `OrgVaultReconcilerService` at svc boot (compares Postgres rows
     * against `GET /v1/transit/keys`). All mutating OrgVault entry points reject
     * STRANDED with `VAULT_STRANDED` so the operator can't drive further state
     * changes against a vault whose KEK is gone. Resolution: run the
     * `meta/processes/runbooks/vault-dev-reinit.md` cascade (#38).
     */
    OrgVaultStatusENUM["STRANDED"] = "STRANDED";
})(OrgVaultStatusENUM || (exports.OrgVaultStatusENUM = OrgVaultStatusENUM = {}));
