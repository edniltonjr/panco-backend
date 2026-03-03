import { CreatePermissionDto } from '@modules/rbac/application/useCases/create-permission/create-permission.dto';
import { PermissionEntity } from '@modules/rbac/domain/entities/permission.entity';
import { IPermissionsRepository } from '@modules/rbac/domain/repositories/permission.repository.interface';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';
import { PermissionMapper } from '@modules/rbac/application/mappers/permission.mapper';
import { Injectable } from '@nestjs/common';
import { PermissionResponseDto } from '@modules/rbac/application/useCases/list-permissions/list-permissions.dto';

@Injectable()
export class PermissionsRepository implements IPermissionsRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly timezoneService: TimezoneService,
  ) {}

  async listPermissionsByUserId(userId: string): Promise<PermissionEntity[]> {
    const userWithRolesAndPermissions =
      await this.prismaService.user.findUnique({
        where: { id: userId },
        include: {
          roles: {
            include: {
              role: {
                include: {
                  permissions: {
                    include: {
                      permission: true,
                    },
                  },
                },
              },
            },
          },
        },
      });

    if (!userWithRolesAndPermissions) {
      return [];
    }

    const permissions = userWithRolesAndPermissions.roles.flatMap((userRole) =>
      userRole.role.permissions.map((rp) =>
        PermissionMapper.toPermissionEntity(rp.permission),
      ),
    );

    const uniquePermissions = Array.from(
      new Map(permissions.map((perm) => [perm.id, perm])).values(),
    );

    return uniquePermissions;
  }

  async create(data: CreatePermissionDto): Promise<void> {
    const permissionEntity = PermissionEntity.create({
      name: data.name,
      description: data.description,
    });

    const rawData = PermissionMapper.toPrismaModel(permissionEntity);

    await this.prismaService.permission.create({
      data: rawData,
    });
  }

  async listAll(): Promise<PermissionResponseDto[]> {
    const permissionsRaw = await this.prismaService.permission.findMany();
    const timezone = this.timezoneService.getTimezone();

    const permissions = permissionsRaw.map((permission) =>
      PermissionMapper.toPermissionEntity(permission, timezone),
    );

    return permissions.map((permission) =>
      PermissionMapper.toResponse(permission, timezone),
    );
  }

  async findById(id: string): Promise<PermissionEntity | null> {
    const permission = await this.prismaService.permission.findUnique({
      where: { id },
    });

    if (!permission) return null;

    return PermissionMapper.toPermissionEntity({ ...permission });
  }

  async findByName(name: string): Promise<PermissionEntity | null> {
    const permission = await this.prismaService.permission.findUnique({
      where: { name },
    });

    if (!permission) return null;

    return PermissionMapper.toPermissionEntity({ ...permission });
  }

  async update(id: string, data: Partial<CreatePermissionDto>): Promise<void> {
    const existing = await this.prismaService.permission.findUnique({
      where: { id },
    });

    if (!existing) {
      throw new Error('Permission not found');
    }

    const updated = {
      ...existing,
      ...data,
      updatedAt: new Date(),
    };

    await this.prismaService.permission.update({
      where: { id },
      data: {
        name: updated.name,
        description: updated.description,
        updatedAt: updated.updatedAt,
      },
    });
  }

  async delete(id: string): Promise<void> {
    await this.prismaService.permission.delete({
      where: { id },
    });
  }
}
