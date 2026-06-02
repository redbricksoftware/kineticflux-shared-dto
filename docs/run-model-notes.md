# Run model notes

Design decisions and deferred items for the run-related types in `shared-dto`.

---

## FlowGraph type rationale {#flow-graph-type-rationale}

`FlowGraph` is the JSON stored on `FlowVersion.data`. It is the serialized
form of the web canvas's ReactFlow graph, but these types are intentionally
declared structurally rather than re-exported from `@xyflow/react`:

- `@xyflow/react` is a frontend-only package (it pulls React). Re-exporting
  its types forced every backend consumer (svc, runner) to carry
  `@xyflow/react` + `@types/react` as devDeps purely to resolve a shared
  type — a cross-boundary dependency leak.
- These structural types describe exactly the fields persisted in the JSON
  and read by backends (`id` / `type` / `position` / `data` on nodes;
  `id` / `source` / `target` / handles on edges). Canvas-only fields
  (width, selected, measured, …) are preserved in the persisted JSON at
  runtime but are not part of the contract — no backend reads them.

The web canvas continues to use xyflow's richer `Node` / `Edge` types and casts
at the serialization boundary (`rfInstance.toObject() as FlowGraph`,
`graph.nodes as Node[]`). Those casts remain sound because xyflow's `Node` /
`Edge` / `ReactFlowJsonObject` are assignable to the structural types in
`src/runs/flow.entity.ts`.

---

## Soft-delete field duplication on `flows` {#soft-delete-duplication}

**F4 Step 5 finding + DEFERRAL:** the `flows` table carries two soft-delete
timestamps:

1. A hand-rolled `deletedAt` plain `@Column`, paired with the audit
   `deletedByUserId` (who-deleted tracking).
2. The embedded `StandardFields.deletedDate` (`@DeleteDateColumn`), which is
   what TypeORM's `softRemove()` actually drives.

That is a genuine duplication. Consolidating onto `StandardFields.deletedDate`
is the desired end-state, **but deferred pre-launch** because:

1. `deletedAt` has a companion `deletedByUserId` (who-deleted audit) with
   NO equivalent on `StandardFields` — collapsing loses that semantic unless
   a `deletedByUserId` column is also added alongside `deletedDate`.
2. svc query sites filter `deletedAt IS NULL`; dropping the column here
   without a coordinated svc query rewrite + backfill of
   `deletedDate <- deletedAt` would break svc at runtime BEFORE the Lane S
   drop migration lands.

**Decision:** KEEP both for now. Track consolidation as a follow-up that lands
the svc query rewrite + backfill + Lane S column-drop together. No entity
change made in F4.

---

## `ts` wire-type inconsistency (OPEN ITEM) {#ts-wire-type}

<!-- TODO(wire-ts-type): see docs/run-model-notes.md#ts-wire-type -->

**Source file:** `src/runs/runEvent.dto.ts`

**2026-05-28 prod-review finding (shared-dto item I):**

`ts` is an ISO **string** on every `terminal`-category `RunEvent` variant, but a
**number** (epoch ms) on the `content`-category `log` and `log_truncated`
variants. This is a live SSE contract: svc `RunEventsConsumerService` emits it
and web parsers consume it, so the type **cannot** be standardized here in
isolation without creating a transient producer/consumer mismatch on a running
stream.

**Fix:** standardize on ISO string across ALL variants. This must land
atomically across:

- `shared-dto` — change `ts: number` to `ts: string` on `log` / `log_truncated`
- **Lane S** — update svc emitter to emit ISO strings on those variants
- **Lane W** — update web parser to parse those as strings (not `Date(ms)`)

Do not change `ts` unilaterally in shared-dto. Re-homed to Lane S + Lane W
coordination.
