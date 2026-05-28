// REDUNDANCY (2026-05-28 prod-review, shared-dto item H): this barrel ships TWO
// parallel DTO families for the same concepts:
//   - test cases:  EvalTestCaseDTO/CreateEvalTestCaseDTO (eval-test-case.dto)
//                  vs TestCaseDTO/CreateTestCaseDTO (test-case.dto)
//   - run cells:   EvalRunCellDTO (eval-run-cell.dto) vs RunCellDTO (run-cell.dto)
// eval-svc imports from BOTH families today, so deleting either set here would
// break eval-svc's build. Consolidation onto a single family is owned by Lane E
// (eval-svc call-site migration first, then prune the dead exports here). Do not
// remove exports from this barrel without that coordinated change.
export * from './eval-test-case.entity';
export * from './eval-test-case-tool.entity';
export * from './eval-validation-rule.dto';
export * from './eval-test-case.dto';
export * from './eval-driver.dto';
export * from './eval-validation-result.dto';
export * from './eval-dry-run.dto';
export * from './eval-run-cell.dto';
export * from './model-selection.dto';
export * from './test-case.dto';
export * from './run.dto';
export * from './run-cell.dto';
export * from './catalog.dto';
export * from './eval-settings.dto';
export * from './create-cell-on-run.dto';
