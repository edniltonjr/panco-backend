import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';

import { CreateRoleDto } from './create-role.dto';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { RolesRepository } from '@modules/rbac/infra/repositories/role.prisma.repository';
import { ROLES_REPOSITORY } from '@modules/rbac/domain/repositories/role.constants';

@Injectable()
export class CreateRoleUseCase {
  constructor(
    @Inject(ROLES_REPOSITORY)
    private readonly roleRepository: RolesRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(dto: CreateRoleDto): Promise<void> {
    const existingRole = await this.roleRepository.findByName(dto.name);

    if (existingRole) {
      throw new UnauthorizedException(
        this.i18n.translate('errors.ROLE_ALREADY_EXISTS'),
      );
    }

    await this.roleRepository.create({
      name: dto.name,
      description: dto.description,
    });
  }
}
