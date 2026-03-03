import { Body, Controller, Post, UsePipes } from '@nestjs/common';
import { I18nZodValidationPipe } from '@shared/infra/http/pipes/i18nzod-validation.pipe';
import { AssignRoleUseCase } from '@modules/rbac/application/useCases/assign-role/assign-role.use-case';
import {
  AssignRoleDto,
  AssignRoleSchema,
} from '@modules/rbac/application/useCases/assign-role/assign-role.dto';

@Controller('user-roles')
export class UserRolesController {
  constructor(private readonly assignRoleUseCase: AssignRoleUseCase) {}

  @Post('assign')
  @UsePipes(I18nZodValidationPipe(AssignRoleSchema))
  async assignRole(@Body() dto: AssignRoleDto) {
    return this.assignRoleUseCase.execute(dto);
  }
}
