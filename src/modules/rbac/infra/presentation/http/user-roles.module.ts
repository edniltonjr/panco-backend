import { Module } from '@nestjs/common';
import { PrismaModule } from '@shared/infra/database/prisma/prisma.module';
import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { UserRolesController } from './user-roles.controller';
import { AssignRoleUseCase } from '@modules/rbac/application/useCases/assign-role/assign-role.use-case';
import { UserRolePrismaRepository } from '../../repositories/user-role.prisma.repository';
import { USER_ROLE_REPOSITORY } from '@modules/rbac/domain/repositories/user-role.constants';

@Module({
  imports: [PrismaModule, TimezoneModule],
  controllers: [UserRolesController],
  providers: [
    AssignRoleUseCase,
    {
      provide: USER_ROLE_REPOSITORY,
      useClass: UserRolePrismaRepository,
    },
  ],
})
export class UserRolesModule {}
