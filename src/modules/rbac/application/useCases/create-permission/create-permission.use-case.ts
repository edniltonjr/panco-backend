import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';

import { CreatePermissionDto } from './create-permission.dto';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';
import { PermissionsRepository } from '@modules/rbac/infra/repositories/permission.prisma.repository';
import { PERMISSION_REPOSITORY } from '@modules/rbac/domain/repositories/permission.constants';

@Injectable()
export class CreatePermissionUseCase {
  constructor(
    @Inject(PERMISSION_REPOSITORY)
    private readonly permissionRepository: PermissionsRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(dto: CreatePermissionDto): Promise<void> {
    const existingPermission = await this.permissionRepository.findByName(
      dto.name,
    );

    if (existingPermission) {
      throw new UnauthorizedException(
        this.i18n.translate('errors.PERMISSION_ALREADY_EXISTS'),
      );
    }

    await this.permissionRepository.create({
      name: dto.name,
      description: dto.description,
    });
  }
}
