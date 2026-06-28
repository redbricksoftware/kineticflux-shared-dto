import { AssistToolNameENUM } from './assist-tool-name.enum.js';

export type AssistFormFieldKind = 'text' | 'secret' | 'select' | 'connectorInstance';

export interface AssistFormSelectOption {
  value: string;
  label: string;
}

export type AssistFormField =
  | { name: string; label: string; description?: string; kind: 'text'; required?: boolean }
  | { name: string; label: string; description?: string; kind: 'secret'; required?: boolean }
  | { name: string; label: string; description?: string; kind: 'select'; required?: boolean; options: AssistFormSelectOption[] }
  // Picker form-kind backed by ConnectorInstance rows of the given vendor.
  // Submission value is the chosen connectorInstanceId (a plain string), so
  // it round-trips through AssistFormSubmissionValue unchanged.
  | { name: string; label: string; description?: string; kind: 'connectorInstance'; vendor: string; required?: boolean };

export interface AssistFormDescriptor {
  title?: string;
  description?: string;
  submitLabel?: string;
  fields: AssistFormField[];
}

export type AssistFormSubmissionValue =
  | string
  | number
  | boolean
  | { variableName: string };

export type AssistFormSubmissionValues = Record<string, AssistFormSubmissionValue>;

export interface AssistConfirmationBlock {
  kind: 'confirmation-required';
  callId: string;
  toolName: string;
  summary: { title: string; detail: string };
}

/**
 * Sent through the existing formSubmission body when the user confirms or
 * cancels a confirmation-required prompt. The `__confirmation` discriminant
 * distinguishes it from a regular field-value map.
 */
export interface AssistConfirmationSubmission {
  __confirmation: true;
  confirmed: boolean;
}

export type AssistMessageBlock =
  | { kind: 'text'; text: string }
  | { kind: 'tool-call'; callId: string; toolName: AssistToolNameENUM; args: unknown }
  | { kind: 'tool-result'; callId: string; result: unknown }
  | { kind: 'form-prompt'; callId: string; form: AssistFormDescriptor }
  | { kind: 'form-submission'; callId: string; values: AssistFormSubmissionValues | AssistConfirmationSubmission }
  | AssistConfirmationBlock
  // One-time signing-secret delivery marker. Carries NO plaintext — the secret
  // is delivered out-of-band via the `trigger-secret` SSE event and is shown
  // once. On reload this renders a muted "delivered (shown once)" note.
  | { kind: 'trigger-secret-delivered'; vertexId: string; componentId: string }
  | { kind: 'error'; code: string; message: string };
