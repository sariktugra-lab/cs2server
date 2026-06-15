import { SetMetadata } from '@nestjs/common';
import { PERMISSIONS_KEY } from '../auth.constants';

/**
 * Require the given permission keys (all-of) to access a route.
 * Use with PermissionsGuard.
 * @example @RequirePermissions('user.ban', 'user.update')
 */
export const RequirePermissions = (...permissions: string[]) =>
  SetMetadata(PERMISSIONS_KEY, permissions);
