import { AuthGuard } from '@modules/auth/application/guards/auth.guard';
import { RequirePermissions } from '@modules/rbac/application/guards/permissions.decorator';
import { PermissionsGuard } from '@modules/rbac/application/guards/permissions.guard';
import { RequireRoles } from '@modules/rbac/application/guards/roles.decorator';
import { RolesGuard } from '@modules/rbac/application/guards/roles.guard';
import { AssignPermissionToRoleUseCase } from '@modules/rbac/application/useCases/assign-permission-role/assign-permission-role.use-case';
import {
  CreateRoleDto,
  CreateRoleSchema,
} from '@modules/rbac/application/useCases/create-role/create-role.dto';
import { CreateRoleUseCase } from '@modules/rbac/application/useCases/create-role/create-role.use-case';
import { ListRolesUseCase } from '@modules/rbac/application/useCases/list-roles/list-roles-use-case';

import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { I18nZodValidationPipe } from '@shared/infra/http/pipes/i18nzod-validation.pipe';

@Controller('roles')
@UseGuards(AuthGuard, RolesGuard, PermissionsGuard)
@RequireRoles('ADMIN')
export class RolesController {
  constructor(
    private readonly createRoleUseCase: CreateRoleUseCase,
    private readonly listRolesUseCase: ListRolesUseCase,
    private readonly assignPermissionToRoleUseCase: AssignPermissionToRoleUseCase,
  ) {}

  @Post()
  @RequirePermissions('roles:create')
  @UsePipes(I18nZodValidationPipe(CreateRoleSchema))
  async create(@Body() createRoleDto: CreateRoleDto) {
    return this.createRoleUseCase.execute(createRoleDto);
  }

  @Get()
  @RequirePermissions('roles:list')
  async list() {
    return this.listRolesUseCase.execute();
  }

  @Post(':roleId/permissions/:permissionId')
  @RequirePermissions('roles:update')
  async assignPermission(
    @Param('roleId') roleId: string,
    @Param('permissionId') permissionId: string,
  ) {
    await this.assignPermissionToRoleUseCase.execute(roleId, permissionId);
    return { message: 'Permissão associada com sucesso à role' };
  }
}
