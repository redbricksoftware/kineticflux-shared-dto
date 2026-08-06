import lib from '@kineticflux/eslint-config/lib';
import { ipaddrRestrictedSyntaxSelectors } from '@kineticflux/eslint-config/restricted-syntax';

export default [
  ...lib,
  {
    // Package-LOCAL guards (not part of the shared preset).
    files: ['src/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            {
              name: '@xyflow/react',
              message:
                'shared-dto must use `import type` from @xyflow/react only — runtime imports leak frontend code into svc/runner. See spec §10.2.',
              allowTypeImports: true,
            },
          ],
        },
      ],
      // This block's `no-restricted-syntax` REPLACES (does not merge) the `lib`
      // preset's ipaddr.js ESM guard for src/**, so re-include those selectors
      // here — src/network/ imports ipaddr.js for the egress allowlist (the G5
      // class). See the eslint-config "Consumer hazard" README note.
      'no-restricted-syntax': [
        'error',
        ...ipaddrRestrictedSyntaxSelectors,
        {
          selector:
            "Decorator[expression.callee.name='PrimaryGeneratedColumn'][expression.arguments.0.value='uuid']",
          message:
            "Use @PrimaryUuidV7Column from shared/decorators instead of @PrimaryGeneratedColumn('uuid'). See meta/docs/superpowers/specs/2026-05-09-uuid-v7-identifiers-design.md.",
        },
      ],
    },
  },
  { ignores: ['dist/**', 'node_modules/**'] },
];
