import { PermissionEntity } from '@modules/rbac/domain/entities/permission.entity';
import { Permission as PrismaPermission } from '@prisma/client';
import { format } from 'date-fns-tz';

type PermissionRaw = {
  id: string;
  name: string;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export class PermissionMapper {
  public static toPermissionEntity(
    raw: PermissionRaw,
    timezone: string = 'UTC',
  ): PermissionEntity {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return PermissionEntity.create(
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
    permission: PermissionEntity,
  ): Omit<PrismaPermission, 'id' | 'createdAt' | 'updatedAt'> {
    return {
      name: permission.name,
      description: permission.description,
    };
  }

  public static toResponse(
    permission: PermissionEntity,
    timezone: string = 'UTC',
  ) {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return {
      id: permission.id,
      name: permission.name,
      description: permission.description,
      createdAt: format(permission.createdAt, formatStr, {
        timeZone: timezone,
      }),
      updatedAt: format(permission.updatedAt, formatStr, {
        timeZone: timezone,
      }),
    };
  }
}
