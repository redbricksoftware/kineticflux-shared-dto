"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GenericHttpNoneCredentialsDTO = void 0;
/**
 * Credentials for a generic_http ConnectorInstance with authType=NONE.
 * Body is intentionally empty — the instance still has a name + metadata,
 * but no Vault SecretRef is created (svc persists secretRefId=null).
 *
 * Spec: docs/superpowers/specs/2026-05-17-connectors-phase-4-http-request-design.md §2.4
 */
class GenericHttpNoneCredentialsDTO {
}
exports.GenericHttpNoneCredentialsDTO = GenericHttpNoneCredentialsDTO;
