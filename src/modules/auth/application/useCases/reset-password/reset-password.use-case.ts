import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { IUsersRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { USERS_REPOSITORY } from '@modules/users/infra/repositories/user.constants';
import { IUserTokenRepository } from '@modules/auth/domain/repositories/user-token.repository.interface';
import { ResetPasswordDto } from './reset-password.dto';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { USER_TOKENS_REPOSITORY } from '@modules/auth/infra/repositories/user-tokens.constants';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class ResetPasswordUseCase {
  constructor(
    private readonly prisma: PrismaService,
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: IUsersRepository,
    @Inject(USER_TOKENS_REPOSITORY)
    private readonly userTokenRepository: IUserTokenRepository,
    private readonly i18n: I18nService<I18nTranslations>,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  async execute({ token, password }: ResetPasswordDto): Promise<void> {
    const userToken = await this.userTokenRepository.findByToken(token);

    if (!userToken || userToken.isExpired() || userToken.isUsed()) {
      this.logger.warn(
        `Invalid or expired token used for password reset. Token: ${token}`,
      );

      throw new UnauthorizedException(
        this.i18n.translate('errors.INVALID_TOKEN'),
      );
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await this.prisma.$transaction(async (tx) => {
      await this.usersRepository.update(
        userToken.userId,
        { password: hashedPassword },
        tx,
      );

      await this.userTokenRepository.markAsUsed(token, tx);

      this.logger.log(
        `Password reset successfully for user ID: ${userToken.userId}`,
      );
    });
  }
}
