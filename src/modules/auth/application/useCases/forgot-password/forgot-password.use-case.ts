import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IUsersRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { USERS_REPOSITORY } from '@modules/users/infra/repositories/user.constants';
import { IUserTokenRepository } from '@modules/auth/domain/repositories/user-token.repository.interface';
import { UserToken } from '@modules/auth/domain/entities/user-token.entity';
import { USER_TOKENS_REPOSITORY } from '@modules/auth/infra/repositories/user-tokens.constants';
import { EmailService } from '@shared/infra/providers/mail/email.service.interface';
import { User } from '@modules/users/domain/entities/user.entity';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { I18nService } from 'nestjs-i18n/dist/services/i18n.service';

@Injectable()
export class ForgotPasswordUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: IUsersRepository,
    @Inject(USER_TOKENS_REPOSITORY)
    private readonly userTokenRepository: IUserTokenRepository,
    @Inject('MAIL_PROVIDER')
    private readonly mailService: EmailService,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  private async sendResetCodeEmail(user: User, code: string) {
    const emailContent = {
      html: `
        <h1>Olá, ${user.name}!</h1>
        <p>Recebemos uma solicitação para redefinir sua senha. Use o código abaixo para continuar.</p>
        <h2 style="text-align:center; letter-spacing: 5px;">${code}</h2>
        <p>Se você não fez essa solicitação, por favor, ignore este e-mail.</p>
        <p>Este código expira em 1 hora.</p>
      `,
    };

    await this.mailService.sendMail(
      user.email,
      'Seu Código de Recuperação de Senha',
      emailContent,
    );
  }
  async execute(email: string): Promise<void> {
    const user = await this.usersRepository.findByEmail(email);

    if (!user) {
      throw new NotFoundException(this.i18n.translate('errors.USER_NOT_FOUND'));
    }

    const expiresIn = new Date();
    expiresIn.setMinutes(expiresIn.getMinutes() + 15);

    const resetCode = Math.floor(100000 + Math.random() * 900000).toString();

    const userTokenEntity = UserToken.create({
      userId: user.id,
      token: resetCode,
      expiresAt: expiresIn,
      type: 'forgot_password',
    });

    await this.userTokenRepository.create(userTokenEntity);

    await this.sendResetCodeEmail(user, resetCode);
  }
}
