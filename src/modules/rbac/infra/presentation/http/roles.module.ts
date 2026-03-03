import { Module } from '@nestjs/common';
import { PrismaModule } from '@shared/infra/database/prisma/prisma.module';
import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { RolesController } from './roles.controller';
import { CreateRoleUseCase } from '@modules/rbac/application/useCases/create-role/create-role.use-case';
import { RolesRepository } from '../../repositories/role.prisma.repository';
import { ListRolesUseCase } from '@modules/rbac/application/useCases/list-roles/list-roles-use-case';
import { AssignPermissionToRoleUseCase } from '@modules/rbac/application/useCases/assign-permission-role/assign-permission-role.use-case';
import { RolePermissionPrismaRepository } from '../../repositories/role-permission.prisma.repository';
import { ROLES_REPOSITORY } from '@modules/rbac/domain/repositories/role.constants';
import { ROLE_PERMISSIONS_REPOSITORY } from '@modules/rbac/domain/repositories/role-permission.constants';
import { PermissionModule } from './permissions.module';

@Module({
  imports: [PrismaModule, TimezoneModule, PermissionModule],
  controllers: [RolesController],
  providers: [
    CreateRoleUseCase,
    ListRolesUseCase,
    AssignPermissionToRoleUseCase,
    {
      provide: ROLES_REPOSITORY,
      useClass: RolesRepository,
    },
    {
      provide: ROLE_PERMISSIONS_REPOSITORY,
      useClass: RolePermissionPrismaRepository,
    },
  ],
})
export class RolesModule {}
