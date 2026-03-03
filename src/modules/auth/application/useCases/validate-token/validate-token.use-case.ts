import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { IUserTokenRepository } from '@modules/auth/domain/repositories/user-token.repository.interface';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { USER_TOKENS_REPOSITORY } from '@modules/auth/infra/repositories/user-tokens.constants';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class ValidateTokenUseCase {
  constructor(
    @Inject(USER_TOKENS_REPOSITORY)
    private readonly userTokenRepository: IUserTokenRepository,
    private readonly i18n: I18nService<I18nTranslations>,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  async execute(token: string): Promise<{ valid: true }> {
    const userToken = await this.userTokenRepository.findByToken(token);

    if (!userToken || userToken.isExpired() || userToken.isUsed()) {
      this.logger.warn(
        `Invalid or expired token validation attempt. Token: ${token}`,
      );

      throw new UnauthorizedException(
        this.i18n.translate('errors.INVALID_TOKEN'),
      );
    }
    return { valid: true };
  }
}
