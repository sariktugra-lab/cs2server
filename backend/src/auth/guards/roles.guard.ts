import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY, SystemRole } from '../auth.constants';
import { AuthenticatedUser } from '../interfaces/jwt-payload.interface';

/**
 * Role-based authorization. Grants access if the user holds ANY of the roles
 * required by @Roles(). SUPER_ADMIN implicitly satisfies every role check.
 * Registered globally — no-ops when a route has no @Roles() metadata.
 */
@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const required = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!required || required.length === 0) return true;

    const { user } = context
      .switchToHttp()
      .getRequest<{ user?: AuthenticatedUser }>();
    if (!user) throw new ForbiddenException('Not authenticated');

    if (user.roles.includes(SystemRole.SUPER_ADMIN)) return true;

    const ok = required.some((role) => user.roles.includes(role));
    if (!ok) {
      throw new ForbiddenException(
        `Requires one of roles: ${required.join(', ')}`,
      );
    }
    return true;
  }
}
