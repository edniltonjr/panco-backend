import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { CreateUserDto } from './create-user.dto';
import { User } from '@modules/users/domain/entities/user.entity';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';
import { IUsersRepository } from '@modules/users/domain/repositories/user.repository.interface';
import { USERS_REPOSITORY } from '@modules/users/infra/repositories/user.constants';
import { LoggerService } from '@shared/infra/providers/logger/logger.service.interface';

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USERS_REPOSITORY)
    private readonly userRepository: IUsersRepository,
    private readonly i18n: I18nService<I18nTranslations>,
    private readonly timezoneService: TimezoneService,
    @Inject('LoggerService')
    private readonly logger: LoggerService,
  ) {}

  async execute(dto: CreateUserDto): Promise<void> {
    const emailInUse = await this.userRepository.findByEmail(dto.email);

    if (emailInUse) {
      await this.logger.warn(
        `Attempt to register with already used email: ${dto.email}`,
      );

      throw new UnauthorizedException(
        this.i18n.translate('errors.EMAIL_IN_USE'),
      );
    }

    const cpfInUse = await this.userRepository.findByCpf(dto.cpf);

    if (cpfInUse) {
      await this.logger.warn(
        `Attempt to register with already used CPF: ${dto.cpf}`,
      );

      throw new UnauthorizedException(this.i18n.translate('errors.CPF_IN_USE'));
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const userEntity = User.create({
      name: dto.name,
      cpf: dto.cpf,
      email: dto.email,
      password: hashedPassword,
      roles: [dto.role],
      status: 'PENDING',
    });

    await this.userRepository.create(userEntity);

    await this.logger.log(
      `New user registered with email: ${dto.email} and role: ${dto.role}`,
    );
  }
}
