import { RoleMapper } from '@modules/rbac/application/mappers/role.mapper';
import { CreateRoleDto } from '@modules/rbac/application/useCases/create-role/create-role.dto';
import { RoleResponseDto } from '@modules/rbac/application/useCases/list-roles/list-roles.dto';
import { RoleEntity } from '@modules/rbac/domain/entities/role.entity';
import { IRolesRepository } from '@modules/rbac/domain/repositories/role.repository.interface';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';

@Injectable()
export class RolesRepository implements IRolesRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly timezoneService: TimezoneService,
  ) {}
  async create(data: CreateRoleDto): Promise<void> {
    const roleEntity = RoleEntity.create({
      name: data.name,
      description: data.description,
    });

    const rawUserData = RoleMapper.toPrismaModel(roleEntity);

    await this.prismaService.role.create({
      data: rawUserData,
    });
  }
  async listAll(): Promise<RoleResponseDto[]> {
    const rolesRaw = await this.prismaService.role.findMany();
    const timezone = this.timezoneService.getTimezone();

    const roles = rolesRaw.map((role) =>
      RoleMapper.toRoleEntity(role, timezone),
    );

    return roles.map((role) => RoleMapper.toResponse(role, timezone));
  }
  async findById(id: string): Promise<RoleEntity | null> {
    const role = await this.prismaService.role.findUnique({
      where: {
        id,
      },
    });

    if (!role) {
      return null;
    }

    return RoleMapper.toRoleEntity(role, this.timezoneService.getTimezone());
  }
  async findByName(name: string): Promise<RoleEntity | null> {
    const role = await this.prismaService.role.findUnique({
      where: {
        name,
      },
    });

    if (!role) {
      return null;
    }

    return RoleMapper.toRoleEntity(role, this.timezoneService.getTimezone());
  }
  async update(id: string, data: Partial<CreateRoleDto>): Promise<void> {
    const existingRole = await this.prismaService.role.findUnique({
      where: { id },
    });

    if (!existingRole) {
      throw new Error('Role not found');
    }

    const updatedRole = {
      ...existingRole,
      ...data,
      updatedAt: new Date(),
    };

    await this.prismaService.role.update({
      where: { id },
      data: {
        name: updatedRole.name,
        description: updatedRole.description,
        updatedAt: updatedRole.updatedAt,
      },
    });
  }
  async delete(id: string): Promise<void> {
    await this.prismaService.role.delete({
      where: { id },
    });
  }
}
