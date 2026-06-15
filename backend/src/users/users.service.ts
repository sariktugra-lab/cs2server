import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma, User } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { SystemRole } from '../auth/auth.constants';

/** User row joined with role names and flattened permission keys. */
export interface UserWithAccess extends User {
  roleNames: string[];
  permissionKeys: string[];
}

/**
 * UsersService — user lookup & creation used by the auth layer. Centralises the
 * role/permission include so access info is loaded consistently everywhere.
 */
@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  private readonly accessInclude = {
    roles: { include: { role: { include: { permissions: { include: { permission: true } } } } } },
  } satisfies Prisma.UserInclude;

  /** Flattens nested roles/permissions into string arrays. */
  private withAccess<
    T extends User & {
      roles: {
        role: { name: string; permissions: { permission: { key: string } }[] };
      }[];
    },
  >(user: T): UserWithAccess {
    const roleNames = user.roles.map((r) => r.role.name);
    const permissionKeys = [
      ...new Set(
        user.roles.flatMap((r) => r.role.permissions.map((p) => p.permission.key)),
      ),
    ];
    return Object.assign(user, { roleNames, permissionKeys });
  }

  async findById(id: string): Promise<UserWithAccess | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: this.accessInclude,
    });
    return user ? this.withAccess(user) : null;
  }

  async findByIdOrThrow(id: string): Promise<UserWithAccess> {
    const user = await this.findById(id);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findByEmail(email: string): Promise<UserWithAccess | null> {
    const user = await this.prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: this.accessInclude,
    });
    return user ? this.withAccess(user) : null;
  }

  async findByUsername(username: string): Promise<UserWithAccess | null> {
    const user = await this.prisma.user.findUnique({
      where: { username },
      include: this.accessInclude,
    });
    return user ? this.withAccess(user) : null;
  }

  /** Resolves the role id for a system role name, creating it if missing. */
  async getOrCreateRoleId(name: SystemRole | string): Promise<string> {
    const role = await this.prisma.role.upsert({
      where: { name },
      update: {},
      create: { name, description: `${name} role`, isSystem: true },
    });
    return role.id;
  }

  /**
   * Creates a user with the default USER role and an empty wallet.
   * `data` provides identity fields; password is expected pre-hashed.
   */
  async createUser(data: {
    username: string;
    email: string;
    passwordHash?: string | null;
    displayName?: string;
    avatarUrl?: string;
    authProvider?: Prisma.UserCreateInput['authProvider'];
    emailVerified?: boolean;
    status?: Prisma.UserCreateInput['status'];
  }): Promise<UserWithAccess> {
    const roleId = await this.getOrCreateRoleId(SystemRole.USER);
    const user = await this.prisma.user.create({
      data: {
        username: data.username,
        email: data.email.toLowerCase(),
        passwordHash: data.passwordHash ?? null,
        displayName: data.displayName,
        avatarUrl: data.avatarUrl,
        authProvider: data.authProvider ?? 'LOCAL',
        emailVerified: data.emailVerified ?? false,
        status: data.status ?? 'ACTIVE',
        roles: { create: { roleId } },
        wallet: { create: {} },
      },
      include: this.accessInclude,
    });
    return this.withAccess(user);
  }

  async setLastLogin(id: string, ip?: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: { lastLoginAt: new Date(), lastLoginIp: ip ?? null },
    });
  }
}
