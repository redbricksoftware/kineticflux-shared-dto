export * from './kf-error.js';
export * from './engine-error.js';
export * from './connector-error.js';
// N5: http-error.ts (KFHttpError, HTTP_STATUS_MAP) is intentionally NOT barreled
// here. It `extends HttpException` from '@nestjs/common', and this barrel is
// reachable from the package ROOT barrel (index -> shared/index -> errors/index),
// so re-exporting it would drag @nestjs/common into the root barrel's transitive
// graph — undesirable for the headless runner engine and other non-Nest consumers.
// Import it via the explicit file subpath instead:
//   import { KFHttpError } from '@kineticflux/shared-dto/errors/http-error';
