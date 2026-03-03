import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller';
import { PermissionModule } from '@modules/rbac/infra/presentation/http/permissions.module';
import { UserAuthenticateUseCase } from '@modules/auth/application/useCases/user-authenticate/user-authenticate.use-case';
import { jwtConstants } from '@shared/constants/jwt.constants';
import { UsersModule } from '@modules/users/infra/presentation/http/users.module';
import { ForgotPasswordUseCase } from '@modules/auth/application/useCases/forgot-password/forgot-password.use-case';
import { USER_TOKENS_REPOSITORY } from '../../repositories/user-tokens.constants';
import { UserTokenPrismaRepository } from '../../repositories/user-token.prisma.repository';
import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { ValidateTokenUseCase } from '@modules/auth/application/useCases/validate-token/validate-token.use-case';
import { ResetPasswordUseCase } from '@modules/auth/application/useCases/reset-password/reset-password.use-case';
import { UserProfileUseCase } from '@modules/auth/application/useCases/user-profile/user-profile.use-case';

@Module({
  imports: [
    UsersModule,
    JwtModule.register({
      global: true,
      secret: jwtConstants.secret,
      signOptions: { expiresIn: jwtConstants.expiresIn },
    }),
    PermissionModule,
    TimezoneModule,
  ],
  controllers: [AuthController],
  providers: [
    UserAuthenticateUseCase,
    ForgotPasswordUseCase,
    ValidateTokenUseCase,
    ResetPasswordUseCase,
    UserProfileUseCase,
    {
      provide: USER_TOKENS_REPOSITORY,
      useClass: UserTokenPrismaRepository,
    },
  ],
  exports: [UserAuthenticateUseCase],
})
export class AuthModule {}
