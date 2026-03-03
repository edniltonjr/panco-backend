import {
  CreateUserDto,
  CreateUserSchema,
} from '@modules/users/application/useCases/create-user/create-user.dto';
import { CreateUserUseCase } from '@modules/users/application/useCases/create-user/create-user.use-case';
import { ListUsersUseCase } from '@modules/users/application/useCases/list-users/list-users.use-case';
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Post,
  Query,
  Req,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import { I18nZodValidationPipe } from '@shared/infra/http/pipes/i18nzod-validation.pipe';
import { RequirePermissions } from '@modules/rbac/application/guards/rbac.decorator';
import { RequireRoles } from '@modules/rbac/application/guards/roles.decorator';
import { AuthGuard } from '@modules/auth/application/guards/auth.guard';
import { RolesGuard } from '@modules/rbac/application/guards/roles.guard';
import { PermissionsGuard } from '@modules/rbac/application/guards/permissions.guard';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiQuery,
  ApiResponse as ApiResponseSwagger,
  ApiTags,
} from '@nestjs/swagger';
import { ApiResponse } from '@shared/infra/http/responses/api-response';
import { createPaginationResponse } from '@shared/utils/pagination.helper';
import {
  UserFiltersDto,
  UserResponseDto,
} from '@modules/users/domain/repositories/user.repository.interface';
import { Request } from 'express';

@ApiTags('Users')
@ApiBearerAuth()
@UseGuards(AuthGuard, RolesGuard, PermissionsGuard)
@RequireRoles('ADMIN')
@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly listUsersUseCase: ListUsersUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar um novo usuário' })
  @ApiResponseSwagger({
    status: 201,
    description: 'Usuário criado com sucesso.',
  })
  @ApiResponseSwagger({ status: 400, description: 'Dados inválidos.' })
  @ApiResponseSwagger({ status: 403, description: 'Acesso negado.' })
  @RequirePermissions('users:create')
  @UsePipes(I18nZodValidationPipe(CreateUserSchema))
  @HttpCode(201)
  async create(@Body() createUserDto: CreateUserDto) {
    return this.createUserUseCase.execute(createUserDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar usuários com paginação e filtros' })
  @RequirePermissions('users:list')
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'name', required: false, description: 'Filtrar por nome' })
  @ApiQuery({
    name: 'email',
    required: false,
    description: 'Filtrar por email',
  })
  @ApiQuery({ name: 'role', required: false, description: 'Filtrar por role' })
  async list(
    @Req() req: Request,
    @Query('page') page: string | number = 1,
    @Query('limit') limit: string | number = 10,
    @Query('name') name?: string,
    @Query('email') email?: string,
    @Query('role') role?: 'ADMIN' | 'JUDGE' | 'VIEWER',
  ): Promise<ApiResponse<UserResponseDto[]>> {
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;

    const filters: UserFiltersDto = {};
    if (name) filters.name = name;
    if (email) filters.email = email;
    if (role) filters.role = role;

    const { items, total } = await this.listUsersUseCase.execute(
      pageNumber,
      limitNumber,
      filters,
    );

    const { metadata, links } = createPaginationResponse({
      req,
      total,
      page: pageNumber,
      limit: limitNumber,
      endpoint: 'users',
    });

    return new ApiResponse(items, metadata, links);
  }
}
