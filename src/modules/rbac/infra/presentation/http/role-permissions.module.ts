import { Module } from '@nestjs/common';
import { RolePermissionPrismaRepository } from '../../repositories/role-permission.prisma.repository';
import { PrismaModule } from '@shared/infra/database/prisma/prisma.module';
import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { RolesModule } from './roles.module';
import { ROLE_PERMISSIONS_REPOSITORY } from '@modules/rbac/domain/repositories/role-permission.constants';

@Module({
  imports: [PrismaModule, TimezoneModule, RolesModule],

  providers: [
    RolePermissionPrismaRepository,
    {
      provide: ROLE_PERMISSIONS_REPOSITORY,
      useClass: RolePermissionPrismaRepository,
    },
  ],
  exports: [RolePermissionPrismaRepository],
})
export class RolePermissionsModule {}
