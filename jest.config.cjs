module.exports = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.ts'],
  moduleNameMapper: { '^(\\.{1,2}/.*)\\.js$': '$1' },
  setupFiles: ['reflect-metadata'],
  // ESM emit is forced by the default-esm preset + useESM (verified: top-level
  // await in tests executes, which is invalid under CJS). We deliberately do NOT
  // set isolatedModules: it can't go in tsconfig.json (TS1272 — emitDecoratorMetadata
  // rejects entity relation types in decorated signatures under isolatedModules),
  // and the ts-jest transpile-only path degrades decorator metadata this
  // entity-heavy package depends on. TS151002 just *recommends* isolatedModules for
  // nodenext's hybrid module kind; it's advisory here, so we silence it.
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { useESM: true, tsconfig: 'tsconfig.test.json', diagnostics: { ignoreCodes: [151002] } }],
  },
  testMatch: ['**/tests/**/*.test.ts']
};
