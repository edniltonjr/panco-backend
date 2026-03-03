import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';

import { I18nTranslations } from 'src/i18n/i18n.generated';
import { UserRolePrismaRepository } from '@modules/rbac/infra/repositories/user-role.prisma.repository';
import { USER_ROLE_REPOSITORY } from '@modules/rbac/domain/repositories/user-role.constants';

export interface AssignRoleDto {
  userId: string;
  roleId: string;
}

@Injectable()
export class AssignRoleUseCase {
  constructor(
    @Inject(USER_ROLE_REPOSITORY)
    private readonly userRoleRepository: UserRolePrismaRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(dto: AssignRoleDto): Promise<void> {
    const alreadyHasRole = await this.userRoleRepository.hasRole(
      dto.userId,
      dto.roleId,
    );

    if (alreadyHasRole) {
      throw new UnauthorizedException(
        this.i18n.translate('errors.USER_ALREADY_HAS_ROLE'),
      );
    }

    await this.userRoleRepository.assignRoleToUser(dto.userId, dto.roleId);
  }
}
