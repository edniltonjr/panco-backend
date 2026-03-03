import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { IUsersRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { USERS_REPOSITORY } from '@modules/users/infra/repositories/user.constants';

import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class UserProfileUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly usersRepository: IUsersRepository,

    private readonly i18n: I18nService<I18nTranslations>,

    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  async execute(userId: string) {
    const user = await this.usersRepository.findById(userId);

    if (!user) {
      this.logger.warn(`User not found with ID: ${userId}`);

      throw new NotFoundException(this.i18n.translate('errors.USER_NOT_FOUND'));
    }

    const roles = await this.usersRepository.getRolesByUserId(user.id);
    const permissions = await this.usersRepository.getPermissionsByUserId(
      user.id,
    );

    await this.logger.log(`Fetched profile for user ID: ${userId}`);

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      cpf: user.cpf,
      status: user.status,
      participant: null,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      roles: roles.map((r) => r.name),
      permissions: permissions.map((p) => p.name),
    };
  }
}
