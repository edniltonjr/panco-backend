import { UserRoleEntity } from '@modules/rbac/domain/entities/user-role.entity';
import { UserRole as PrismaUserRole } from '@prisma/client';
import { format } from 'date-fns-tz';

type UserRoleRaw = {
  id: string;
  userId: string;
  roleId: string;
  createdAt: Date;
  updatedAt: Date;
};

export class UserRoleMapper {
  public static toUserRoleEntity(
    raw: UserRoleRaw,
    timezone: string = 'UTC',
  ): UserRoleEntity {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return UserRoleEntity.create(
      {
        userId: raw.userId,
        roleId: raw.roleId,
        createdAt: format(raw.createdAt, formatStr, { timeZone: timezone }),
        updatedAt: format(raw.updatedAt, formatStr, { timeZone: timezone }),
      },
      raw.id,
    );
  }

  public static toPrismaModel(
    entity: UserRoleEntity,
  ): Omit<PrismaUserRole, 'id'> {
    return {
      userId: entity.userId,
      roleId: entity.roleId,
      createdAt: entity.createdAt ? new Date(entity.createdAt) : new Date(),
      updatedAt: entity.updatedAt ? new Date(entity.updatedAt) : new Date(),
    };
  }

  public static toResponse(entity: UserRoleEntity, timezone: string = 'UTC') {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return {
      id: entity.id,
      userId: entity.userId,
      roleId: entity.roleId,
      createdAt: format(entity.createdAt, formatStr, {
        timeZone: timezone,
      }),
      updatedAt: format(entity.updatedAt, formatStr, {
        timeZone: timezone,
      }),
    };
  }
}
