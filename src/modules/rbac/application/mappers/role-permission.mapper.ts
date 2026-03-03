import { RolePermissionEntity } from '@modules/rbac/domain/entities/role-permission.entity';
import { RolePermission as PrismaRolePermission } from '@prisma/client';
import { format } from 'date-fns-tz';

type RolePermissionRaw = {
  id: string;
  roleId: string;
  permissionId: string;
  createdAt: Date;
  updatedAt: Date;
};

export class RolePermissionMapper {
  public static toRolePermissionEntity(
    raw: RolePermissionRaw,
    timezone: string = 'UTC',
  ): RolePermissionEntity {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return RolePermissionEntity.create(
      {
        roleId: raw.roleId,
        permissionId: raw.permissionId,
        createdAt: format(raw.createdAt, formatStr, { timeZone: timezone }),
        updatedAt: format(raw.updatedAt, formatStr, { timeZone: timezone }),
      },
      raw.id,
    );
  }

  public static toPrismaModel(
    entity: RolePermissionEntity,
  ): Omit<PrismaRolePermission, 'id'> {
    return {
      roleId: entity.roleId,
      permissionId: entity.permissionId,
      createdAt: entity.createdAt ? new Date(entity.createdAt) : new Date(),
      updatedAt: entity.updatedAt ? new Date(entity.updatedAt) : new Date(),
    };
  }

  public static toResponse(
    entity: RolePermissionEntity,
    timezone: string = 'UTC',
  ) {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return {
      id: entity.id,
      roleId: entity.roleId,
      permissionId: entity.permissionId,
      createdAt: format(entity.createdAt, formatStr, { timeZone: timezone }),
      updatedAt: format(entity.updatedAt, formatStr, { timeZone: timezone }),
    };
  }
}
