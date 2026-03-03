import { UserRoleMapper } from '@modules/rbac/application/mappers/user-role.mapper';
import { UserRoleEntity } from '@modules/rbac/domain/entities/user-role.entity';
import { IUserRoleRepository } from '@modules/rbac/domain/repositories/user-role.repository.interface';
import { Injectable } from '@nestjs/common';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';

@Injectable()
export class UserRolePrismaRepository implements IUserRoleRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly timezoneService: TimezoneService,
  ) {}
  async assignRoleToUser(userId: string, roleId: string): Promise<void> {
    const userRoleEntity = UserRoleEntity.create({ userId, roleId });
    const rawUserRoleData = UserRoleMapper.toPrismaModel(userRoleEntity);

    await this.prismaService.userRole.create({
      data: rawUserRoleData,
    });
  }
  async removeRoleFromUser(userId: string, roleId: string): Promise<void> {
    await this.prismaService.userRole.deleteMany({
      where: {
        userId,
        roleId,
      },
    });
  }
  async listRolesByUserId(userId: string): Promise<UserRoleEntity[]> {
    const userRolesRaw = await this.prismaService.userRole.findMany({
      where: {
        userId,
      },
    });
    const timezone = this.timezoneService.getTimezone();

    const userRoles = userRolesRaw.map((userRole) =>
      UserRoleMapper.toUserRoleEntity(userRole, timezone),
    );

    return userRoles;
  }
  async listUsersByRoleId(roleId: string): Promise<UserRoleEntity[]> {
    const userRolesRaw = await this.prismaService.userRole.findMany({
      where: {
        roleId,
      },
    });
    const timezone = this.timezoneService.getTimezone();

    const userRoles = userRolesRaw.map((userRole) =>
      UserRoleMapper.toUserRoleEntity(userRole, timezone),
    );

    return userRoles;
  }
  async hasRole(userId: string, roleId: string): Promise<boolean> {
    const userRole = await this.prismaService.userRole.findFirst({
      where: {
        userId,
        roleId,
      },
    });

    return !!userRole;
  }
}
