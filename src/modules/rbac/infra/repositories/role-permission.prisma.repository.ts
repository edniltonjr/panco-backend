import { RolePermissionEntity } from '@modules/rbac/domain/entities/role-permission.entity';
import { IRolePermissionRepository } from '@modules/rbac/domain/repositories/role-permission.repository.interface';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';

@Injectable()
export class RolePermissionPrismaRepository
  implements IRolePermissionRepository
{
  constructor(
    private readonly prismaService: PrismaService,
    private readonly timezoneService: TimezoneService,
  ) {}
  async assignPermissionToRole(
    roleId: string,
    permissionId: string,
  ): Promise<void> {
    await this.prismaService.rolePermission.create({
      data: {
        roleId,
        permissionId,
      },
    });
  }
  async removePermissionFromRole(
    roleId: string,
    permissionId: string,
  ): Promise<void> {
    await this.prismaService.rolePermission.deleteMany({
      where: {
        roleId,
        permissionId,
      },
    });
  }
  async listPermissionsByRoleId(
    roleId: string,
  ): Promise<RolePermissionEntity[]> {
    const rolePermissionsRaw = await this.prismaService.rolePermission.findMany(
      {
        where: { roleId },
      },
    );

    const rolePermissions = rolePermissionsRaw.map((rp) =>
      RolePermissionEntity.create(
        {
          roleId: rp.roleId,
          permissionId: rp.permissionId,
          createdAt: rp.createdAt.toISOString(),
          updatedAt: rp.updatedAt.toISOString(),
        },
        rp.id,
      ),
    );

    return rolePermissions;
  }
  async listRolesByPermissionId(
    permissionId: string,
  ): Promise<RolePermissionEntity[]> {
    const rolePermissionsRaw = await this.prismaService.rolePermission.findMany(
      {
        where: { permissionId },
      },
    );

    const rolePermissions = rolePermissionsRaw.map((rp) =>
      RolePermissionEntity.create(
        {
          roleId: rp.roleId,
          permissionId: rp.permissionId,
          createdAt: rp.createdAt.toISOString(),
          updatedAt: rp.updatedAt.toISOString(),
        },
        rp.id,
      ),
    );

    return rolePermissions;
  }
  async hasPermission(roleId: string, permissionId: string): Promise<boolean> {
    const count = await this.prismaService.rolePermission.count({
      where: {
        roleId,
        permissionId,
      },
    });
    return count > 0;
  }
}
