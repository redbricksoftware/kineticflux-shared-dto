import type { ComponentManifestDTO } from '../../components/component.dto.js';

/**
 * Evaluate an input's `activeWhen` gate against the node's data. Returns true
 * when the input is active (every (k,v) pair matches `data[k] === v`) or when
 * the input has no `activeWhen`. Mirrors the predicate used by
 * `validateInputValuesAgainstManifest` (see `validateInputValuesAgainstManifest.ts`)
 * and svc's save-time validator so default-application, validation, and the
 * canvas agree on which inputs are live for a given configuration.
 */
export function inputIsActive(
  input: { activeWhen?: Record<string, string | number | boolean> },
  data: Record<string, unknown>,
): boolean {
  const aw = input.activeWhen;
  if (!aw) return true;
  return Object.entries(aw).every(([k, v]) => data[k] === v);
}

/**
 * Walk the manifest's inputs. For each one whose value in `inputs` is missing
 * (`undefined`) and whose manifest definition carries a `value` default, fill
 * in the default. Mirrors the UI form's default-value behavior at runtime —
 * components don't have to write `??` defaults in `build()` for every input.
 *
 * TWO-PASS so the result matches the POST-default view the validator gates on
 * (`validateInputValuesAgainstManifest`): a gated input's `activeWhen` may
 * reference a CONTROLLING field whose own value comes only from its manifest
 * default. If we evaluated `activeWhen` against the pre-default inputs (where
 * the controlling field is still undefined) we'd wrongly skip the gated input's
 * default; the validator would then apply the controlling default, see the
 * gated input as active+required+missing, and FAIL the run. So:
 *   Pass 1 — apply defaults for inputs WITHOUT `activeWhen` (plain +
 *            controlling fields), seeding their values into the working map.
 *   Pass 2 — for inputs WITH `activeWhen`, evaluate `inputIsActive` against the
 *            pass-1-resolved map and apply the default only if active.
 * The end state is exactly what the validator sees, so the two never disagree.
 * (audit: executor.ts:459; Task 2.1 review HIGH-1)
 *
 * Returns a fresh object only if a default was actually applied.
 */
export function applyDefaultInputs(
  inputs: Record<string, unknown>,
  manifest: ComponentManifestDTO,
): Record<string, unknown> {
  let next: Record<string, unknown> | null = null;
  const valueOf = (name: string): unknown => (next ? next[name] : inputs[name]);

  // Pass 1: ungated inputs (includes the controlling fields whose defaults gate
  // others). Seeding these first lets pass 2 evaluate activeWhen post-default.
  for (const input of manifest.inputs) {
    if (input.activeWhen) continue;
    if (valueOf(input.name) !== undefined) continue;
    const def = (input as { value?: unknown }).value;
    if (def === undefined) continue;
    next ??= { ...inputs };
    next[input.name] = def;
  }

  // Pass 2: gated inputs, evaluated against the running post-default map (the
  // same post-default view the validator uses) — so a controlling field's
  // pass-1 default, or an earlier gated input's applied default in a
  // gated-controls-gated chain, is visible. An inactive input still gets no
  // default — the canvas hides it, the validator ignores it, build() won't read it.
  for (const input of manifest.inputs) {
    if (!input.activeWhen) continue;
    if (valueOf(input.name) !== undefined) continue;
    const def = (input as { value?: unknown }).value;
    if (def === undefined) continue;
    if (!inputIsActive(input, next ?? inputs)) continue;
    next ??= { ...inputs };
    next[input.name] = def;
  }

  return next ?? inputs;
}
