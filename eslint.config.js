import lib from '@kineticflux/eslint-config/lib';

export default [
  ...lib,
  { files: ['src/**/*.ts', 'tests/**/*.ts'] },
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
      'no-restricted-syntax': [
        'error',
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
