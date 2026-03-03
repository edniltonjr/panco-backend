import { Inject, Injectable } from '@nestjs/common';

import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { PermissionsRepository } from '@modules/rbac/infra/repositories/permission.prisma.repository';
import { PermissionResponseDto } from './list-permissions.dto';
import { PERMISSION_REPOSITORY } from '@modules/rbac/domain/repositories/permission.constants';

@Injectable()
export class ListPermissionsUseCase {
  constructor(
    @Inject(PERMISSION_REPOSITORY)
    private readonly permissionRepository: PermissionsRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(): Promise<PermissionResponseDto[]> {
    const permissions = await this.permissionRepository.listAll();
    return permissions;
  }
}
