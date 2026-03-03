import { Module, Scope } from '@nestjs/common';
import { I18nModule, AcceptLanguageResolver, QueryResolver } from 'nestjs-i18n';
import * as path from 'path';
import { PrismaModule } from './shared/infra/database/prisma/prisma.module';
import { UsersModule } from '@modules/users/infra/presentation/http/users.module';
import { RolesModule } from '@modules/rbac/infra/presentation/http/roles.module';
import { PermissionModule } from '@modules/rbac/infra/presentation/http/permissions.module';
import { RolePermissionsModule } from '@modules/rbac/infra/presentation/http/role-permissions.module';

import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { TimezoneInterceptor } from '@shared/infra/timezone/timezone.interceptor';
import { UserRolesModule } from '@modules/rbac/infra/presentation/http/user-roles.module';
import { AuthModule } from '@modules/auth/infra/presentation/http/auth.module';
import { LoggerModule } from '@shared/infra/providers/logger/logger.module';
import { EmailModule } from '@shared/infra/providers/mail/email.module';
import { CustomThrottlerGuard } from '@shared/infra/http/guards/custom-throttler.guard';
import { ThrottlerModule } from '@nestjs/throttler';

const isProd = process.env.NODE_ENV === 'production';

const i18nPath = isProd
  ? path.join(__dirname, '../i18n')
  : path.join(process.cwd(), 'src/i18n');

@Module({
  imports: [
    I18nModule.forRoot({
      fallbackLanguage: 'en',
      loaderOptions: {
        path: i18nPath,
        watch: !isProd,
      },
      resolvers: [
        { use: QueryResolver, options: ['lang'] },
        AcceptLanguageResolver,
      ],
      typesOutputPath: path.join(process.cwd(), 'src/i18n/i18n.generated.ts'),
    }),
    ThrottlerModule.forRoot({
      throttlers: [
        {
          ttl: 60000,
          limit: 10,
        },
      ],
    }),
    PrismaModule,
    AuthModule,
    UsersModule,
    RolesModule,
    UserRolesModule,
    PermissionModule,
    RolePermissionsModule,
    TimezoneModule,
    LoggerModule,
    EmailModule,
  ],
  providers: [
    {
      provide: APP_INTERCEPTOR,
      useClass: TimezoneInterceptor,
      scope: Scope.REQUEST,
    },
    {
      provide: APP_GUARD,
      useClass: CustomThrottlerGuard,
    },
  ],
})
export class AppModule {}
