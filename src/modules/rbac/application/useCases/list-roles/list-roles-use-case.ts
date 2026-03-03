import { Inject, Injectable } from '@nestjs/common';

import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { RolesRepository } from '@modules/rbac/infra/repositories/role.prisma.repository';
import { RoleResponseDto } from './list-roles.dto';
import { ROLES_REPOSITORY } from '@modules/rbac/domain/repositories/role.constants';

@Injectable()
export class ListRolesUseCase {
  constructor(
    @Inject(ROLES_REPOSITORY)
    private readonly roleRepository: RolesRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(): Promise<RoleResponseDto[]> {
    const roles = await this.roleRepository.listAll();
    return roles;
  }
}
