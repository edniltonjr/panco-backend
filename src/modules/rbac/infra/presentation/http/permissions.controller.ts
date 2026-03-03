import { AuthGuard } from '@modules/auth/application/guards/auth.guard';
import { RequirePermissions } from '@modules/rbac/application/guards/permissions.decorator';
import { PermissionsGuard } from '@modules/rbac/application/guards/permissions.guard';
import { RequireRoles } from '@modules/rbac/application/guards/roles.decorator';
import { RolesGuard } from '@modules/rbac/application/guards/roles.guard';
import {
  CreatePermissionDto,
  CreatePermissionSchema,
} from '@modules/rbac/application/useCases/create-permission/create-permission.dto';
import { CreatePermissionUseCase } from '@modules/rbac/application/useCases/create-permission/create-permission.use-case';
import { ListPermissionsUseCase } from '@modules/rbac/application/useCases/list-permissions/list-permissions-use-case';

import {
  Body,
  Controller,
  Get,
  Post,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { I18nZodValidationPipe } from '@shared/infra/http/pipes/i18nzod-validation.pipe';

@Controller('permissions')
@UseGuards(AuthGuard, RolesGuard, PermissionsGuard)
@RequireRoles('ADMIN')
export class PermissionsController {
  constructor(
    private readonly createPermissionUseCase: CreatePermissionUseCase,
    private readonly listPermissionsUseCase: ListPermissionsUseCase,
  ) {}

  @Post()
  @RequirePermissions('permissions:create')
  @UsePipes(I18nZodValidationPipe(CreatePermissionSchema))
  async create(@Body() createPermissionDto: CreatePermissionDto) {
    return this.createPermissionUseCase.execute(createPermissionDto);
  }

  @Get()
  @RequirePermissions('permissions:list')
  async list() {
    return this.listPermissionsUseCase.execute();
  }
}
