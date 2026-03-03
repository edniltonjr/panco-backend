import { RoleEntity } from '@modules/rbac/domain/entities/role.entity';
import { Role as PrismaRole } from '@prisma/client';
import { format } from 'date-fns-tz';

type RoleRaw = {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export class RoleMapper {
  public static toRoleEntity(
    raw: RoleRaw,
    timezone: string = 'UTC',
  ): RoleEntity {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return RoleEntity.create(
      {
        name: raw.name,
        description: raw.description ?? undefined,
        createdAt: format(raw.createdAt, formatStr, { timeZone: timezone }),
        updatedAt: format(raw.updatedAt, formatStr, { timeZone: timezone }),
      },
      raw.id,
    );
  }

  public static toPrismaModel(
    role: RoleEntity,
  ): Omit<PrismaRole, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      name: role.name,
      description: role.description,
    };
  }

  public static toResponse(role: RoleEntity, timezone: string = 'UTC') {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return {
      id: role.id,
      name: role.name,
      description: role.description,
      createdAt: format(role.createdAt, formatStr, { timeZone: timezone }),
      updatedAt: format(role.updatedAt, formatStr, { timeZone: timezone }),
    };
  }
}
