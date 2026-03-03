import { UserMapper } from '@modules/users/application/mappers/user.mapper';
import { User } from '@modules/users/domain/entities/user.entity';
import {
  IUsersRepository,
  PaginatedResult,
  UpdateUserDto,
  UserFiltersDto,
  UserResponseDto,
} from '@modules/users/domain/repositories/user.repository.interface';
import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';

@Injectable()
export class UserPrismaRepository implements IUsersRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly timezoneService: TimezoneService,
  ) {}
  async update(
    id: string,
    data: UpdateUserDto,
    tx?: Prisma.TransactionClient,
  ): Promise<void> {
    const client = tx ?? this.prismaService;
    await client.user.update({
      where: { id },
      data,
    });
  }
  async getRolesByUserId(
    userId: string,
  ): Promise<{ id: string; name: string }[]> {
    const roles = await this.prismaService.userRole.findMany({
      where: {
        userId,
      },
      select: {
        role: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return roles.map((r) => r.role);
  }
  async getPermissionsByUserId(
    userId: string,
  ): Promise<{ id: string; name: string }[]> {
    const permissions = await this.prismaService.userRole.findMany({
      where: {
        userId,
      },
      select: {
        role: {
          select: {
            permissions: {
              select: {
                permission: {
                  select: {
                    id: true,
                    name: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    const permsSet = new Set<string>();
    const result: { id: string; name: string }[] = [];

    permissions.forEach((r) => {
      r.role.permissions.forEach((rp) => {
        if (!permsSet.has(rp.permission.id)) {
          permsSet.add(rp.permission.id);
          result.push(rp.permission);
        }
      });
    });

    return result;
  }
  async findById(id: string): Promise<User | null> {
    const user = await this.prismaService.user.findUnique({
      select: {
        id: true,
        name: true,
        email: true,
        password: true,
        cpf: true,
        status: true,
        createdAt: true,
        updatedAt: true,
        roles: {
          select: {
            role: {
              select: {
                name: true,
              },
            },
          },
        },
      },
      where: {
        id,
      },
    });

    if (!user) {
      return null;
    }

    return UserMapper.toUserEntity(user, this.timezoneService.getTimezone());
  }
  async findByCpf(cpf: string): Promise<User | null> {
    const user = await this.prismaService.user.findFirst({
      where: {
        cpf,
      },
    });

    if (!user) {
      return null;
    }

    return UserMapper.toUserEntity(user, this.timezoneService.getTimezone());
  }
  async listAll(
    page: number,
    limit: number,
    filters: UserFiltersDto = {},
  ): Promise<PaginatedResult<UserResponseDto>> {
    const where: Prisma.UserWhereInput = {};

    if (filters.name)
      where.name = { contains: filters.name, mode: 'insensitive' };
    if (filters.email)
      where.email = { contains: filters.email, mode: 'insensitive' };
    if (filters.role) where.roles = { some: { role: { name: filters.role } } }; // filtra pelo nome do role

    const [usersRaw, total] = await this.prismaService.$transaction([
      this.prismaService.user.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        include: { roles: { select: { role: { select: { name: true } } } } },
        orderBy: { createdAt: 'desc' },
      }),
      this.prismaService.user.count({ where }),
    ]);

    const timezone = this.timezoneService.getTimezone();

    const items = usersRaw
      .map((user) => UserMapper.toUserEntity(user, timezone))
      .map((user) => UserMapper.toResponse(user, timezone));

    return { items, total, page, limit };
  }

  async create(user: User, tx?: Prisma.TransactionClient): Promise<User> {
    const client = tx ?? this.prismaService;

    const roleNames = user.roles;

    const rolesData =
      roleNames && roleNames.length > 0
        ? {
            create: roleNames.map((roleName) => ({
              role: {
                connect: {
                  name: roleName,
                },
              },
            })),
          }
        : undefined;

    const data = {
      name: user.name,
      email: user.email,
      password: user.password,
      cpf: user.cpf,
      roles: rolesData,
    };

    const createdUser = await client.user.create({
      data,
    });

    return UserMapper.toUserEntity(
      createdUser,
      this.timezoneService.getTimezone(),
    );
  }
  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prismaService.user.findUnique({
      where: {
        email,
      },
    });

    if (!user) {
      return null;
    }

    return UserMapper.toUserEntity(user, this.timezoneService.getTimezone());
  }
}
