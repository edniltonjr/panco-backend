import { Module } from '@nestjs/common';
import { PrismaModule } from '@shared/infra/database/prisma/prisma.module';
import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { PermissionsController } from './permissions.controller';
import { CreatePermissionUseCase } from '@modules/rbac/application/useCases/create-permission/create-permission.use-case';
import { PermissionsRepository } from '../../repositories/permission.prisma.repository';
import { ListPermissionsUseCase } from '@modules/rbac/application/useCases/list-permissions/list-permissions-use-case';
import { PERMISSION_REPOSITORY } from '@modules/rbac/domain/repositories/permission.constants';

@Module({
  imports: [PrismaModule, TimezoneModule],
  controllers: [PermissionsController],
  providers: [
    CreatePermissionUseCase,
    ListPermissionsUseCase,
    {
      provide: PERMISSION_REPOSITORY,
      useClass: PermissionsRepository,
    },
  ],
  exports: [PERMISSION_REPOSITORY],
})
export class PermissionModule {}
