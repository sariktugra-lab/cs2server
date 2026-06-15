import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY, SystemRole } from '../auth.constants';
import { AuthenticatedUser } from '../interfaces/jwt-payload.interface';

/**
 * Fine-grained permission authorization. Grants access only if the user holds
 * ALL permission keys required by @RequirePermissions(). SUPER_ADMIN bypasses.
 * Registered globally — no-ops when a route has no @RequirePermissions().
 */
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );
    if (!required || required.length === 0) return true;

    const { user } = context
      .switchToHttp()
      .getRequest<{ user?: AuthenticatedUser }>();
    if (!user) throw new ForbiddenException('Not authenticated');

    if (user.roles.includes(SystemRole.SUPER_ADMIN)) return true;

    const missing = required.filter((p) => !user.permissions.includes(p));
    if (missing.length > 0) {
      throw new ForbiddenException(
        `Missing permission(s): ${missing.join(', ')}`,
      );
    }
    return true;
  }
}
