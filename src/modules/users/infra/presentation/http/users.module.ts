import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { PrismaModule } from '@shared/infra/database/prisma/prisma.module';
import { CreateUserUseCase } from '@modules/users/application/useCases/create-user/create-user.use-case';
import { UserPrismaRepository } from '../../repositories/user.prisma.repository';
import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { ListUsersUseCase } from '@modules/users/application/useCases/list-users/list-users.use-case';
import { PermissionModule } from '@modules/rbac/infra/presentation/http/permissions.module';
import { USERS_REPOSITORY } from '../../repositories/user.constants';

@Module({
  imports: [PrismaModule, TimezoneModule, PermissionModule],
  controllers: [UsersController],
  providers: [
    CreateUserUseCase,
    ListUsersUseCase,
    {
      provide: USERS_REPOSITORY,
      useClass: UserPrismaRepository,
    },
  ],
  exports: [USERS_REPOSITORY, CreateUserUseCase, ListUsersUseCase],
})
export class UsersModule {}
