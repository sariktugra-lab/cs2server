import { SetMetadata } from '@nestjs/common';
import { ROLES_KEY, SystemRole } from '../auth.constants';

/**
 * Restrict a route to the given roles (any-of). Use with RolesGuard.
 * @example @Roles(SystemRole.ADMIN, SystemRole.MODERATOR)
 */
export const Roles = (...roles: (SystemRole | string)[]) =>
  SetMetadata(ROLES_KEY, roles);

/** Convenience: ADMIN or SUPER_ADMIN. */
export const AdminOnly = () => Roles(SystemRole.ADMIN, SystemRole.SUPER_ADMIN);

/** Convenience: SUPER_ADMIN only. */
export const SuperAdminOnly = () => Roles(SystemRole.SUPER_ADMIN);
