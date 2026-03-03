import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { SignInDto } from './user-authenticate.dto';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { IUsersRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { USERS_REPOSITORY } from '@modules/users/infra/repositories/user.constants';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class UserAuthenticateUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private usersRepository: IUsersRepository,
    private readonly i18n: I18nService<I18nTranslations>,
    private jwtService: JwtService,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  async signin(data: SignInDto) {
    this.logger.log(
      `Starting login attempt for email: ${data.email}`,
      UserAuthenticateUseCase.name,
    );

    const user = await this.usersRepository.findByEmail(data.email);

    if (!user) {
      this.logger.warn(
        `Authentication failed: Email not found - ${data.email}`,
        UserAuthenticateUseCase.name,
      );
      throw new UnauthorizedException(
        this.i18n.translate('errors.INVALID_CREDENTIALS'),
      );
    }

    const isPasswordValid = await bcrypt.compare(data.password, user.password);

    if (!isPasswordValid) {
      this.logger.warn(
        `Authentication failed: Invalid password for user ${user.id}`,
        UserAuthenticateUseCase.name,
      );
      throw new UnauthorizedException(
        this.i18n.translate('errors.INVALID_CREDENTIALS'),
      );
    }

    const userRoles = await this.usersRepository.getRolesByUserId(user.id);
    const userPermissions = await this.usersRepository.getPermissionsByUserId(
      user.id,
    );

    if (user.status === 'PENDING') {
      await this.usersRepository.update(user.id, { status: 'INCOMPLETED' });
    }

    if (user.status === 'BANNED') {
      this.logger.warn(
        `Authentication failed: User ${user.id} is banned`,
        UserAuthenticateUseCase.name,
      );
      throw new UnauthorizedException(
        this.i18n.translate('errors.USER_BANNED'),
      );
    }

    const payload = {
      id: user.id,
      email: user.email,
      name: user.name,
      roles: userRoles.map((r) => r.name),
      permissions: userPermissions.map((p) => p.name),
      participantId: user.participantId,
    };

    const token = await this.jwtService.signAsync(payload);

    this.logger.log(
      `User ${user.id} successfully authenticated.`,
      UserAuthenticateUseCase.name,
    );

    return {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
      token,
    };
  }
}
