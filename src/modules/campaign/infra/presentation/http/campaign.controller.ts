import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
  UsePipes,
  Req,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import { Request } from 'express';
import { I18nZodValidationPipe } from '@shared/infra/http/pipes/i18nzod-validation.pipe';
import { CreateCampaignUseCase } from '@modules/campaign/application/useCases/create-campaign/create-campaign.use-case';
import {
  CreateCampaignDto,
  CreateCampaignSchema,
} from '@modules/campaign/application/useCases/create-campaign/create-campaign.dto';
import { ListCampaignsUseCase } from '@modules/campaign/application/useCases/list-campaigns/list-campaigns.use-case';
import { UpdateCampaignUseCase } from '@modules/campaign/application/useCases/update-campaign/update-campaign.use-case';
import { DeleteCampaignUseCase } from '@modules/campaign/application/useCases/delete-campaign/delete-campaign.use-case';
import {
  UpdateCampaignDto,
  UpdateCampaignSchema,
} from '@modules/campaign/application/useCases/update-campaign/update-campaign.dto';
import { AuthGuard } from '@modules/auth/application/guards/auth.guard';
import { RolesGuard } from '@modules/rbac/application/guards/roles.guard';
import { PermissionsGuard } from '@modules/rbac/application/guards/permissions.guard';
import { RequireRoles } from '@modules/rbac/application/guards/roles.decorator';
import { RequirePermissions } from '@modules/rbac/application/guards/permissions.decorator';
import { ApiResponse } from '@shared/infra/http/responses/api-response';
import {
  CampaignFiltersDto,
  CampaignResponseDto,
} from '@modules/campaign/domain/repositories/campaign.repository.interface';
import { createPaginationResponse } from '@shared/utils/pagination.helper';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiTags,
  ApiResponse as ApiResponseSwagger,
  ApiQuery,
  ApiParam,
} from '@nestjs/swagger';

@ApiTags('Campaigns')
@ApiBearerAuth()
@Controller('campaigns')
@UseGuards(AuthGuard, RolesGuard, PermissionsGuard)
@RequireRoles('ADMIN')
export class CampaignsController {
  constructor(
    private readonly createCampaignUseCase: CreateCampaignUseCase,
    private readonly listCampaignsUseCase: ListCampaignsUseCase,
    private readonly updateCampaignUseCase: UpdateCampaignUseCase,
    private readonly deleteCampaignUseCase: DeleteCampaignUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Criar uma nova campanha' })
  @ApiResponseSwagger({
    status: 201,
    description: 'Campanha criada com sucesso.',
  })
  @ApiResponseSwagger({ status: 400, description: 'Dados inválidos.' })
  @ApiResponseSwagger({ status: 403, description: 'Acesso negado.' })
  @RequirePermissions('campaigns:create')
  @UsePipes(I18nZodValidationPipe(CreateCampaignSchema))
  async create(@Body() createCampaignDto: CreateCampaignDto) {
    return this.createCampaignUseCase.execute(createCampaignDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar campanhas com paginação e filtros' })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Número da página',
    type: Number,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Itens por página',
    type: Number,
  })
  @ApiQuery({ name: 'name', required: false, description: 'Filtrar por nome' })
  @ApiQuery({
    name: 'description',
    required: false,
    description: 'Filtrar por descrição',
  })
  @ApiQuery({
    name: 'startDate',
    required: false,
    description: 'Filtrar por data de início (YYYY-MM-DD)',
  })
  @ApiQuery({
    name: 'endDate',
    required: false,
    description: 'Filtrar por data de término (YYYY-MM-DD)',
  })
  @ApiResponseSwagger({
    status: 200,
    description: 'Lista de campanhas retornada com sucesso.',
  })
  @ApiResponseSwagger({ status: 403, description: 'Acesso negado.' })
  @RequirePermissions('campaigns:list')
  async list(
    @Req() req: Request,
    @Query('page') page: string | number = 1,
    @Query('limit') limit: string | number = 10,
    @Query('name') name?: string,
    @Query('description') description?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ): Promise<ApiResponse<CampaignResponseDto[]>> {
    const pageNumber = Number(page) || 1;
    const limitNumber = Number(limit) || 10;

    const filters: CampaignFiltersDto = {};
    if (name) filters.name = name;
    if (description) filters.description = description;
    if (startDate) filters.startDate = new Date(startDate);
    if (endDate) filters.endDate = new Date(endDate);

    const { items, total } = await this.listCampaignsUseCase.execute(
      pageNumber,
      limitNumber,
      filters,
    );

    const { metadata, links } = createPaginationResponse({
      req,
      total,
      page: pageNumber,
      limit: limitNumber,
      endpoint: 'campaigns',
    });

    return new ApiResponse(items, metadata, links);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Atualizar uma campanha existente' })
  @ApiParam({ name: 'id', description: 'ID da campanha (UUID)' })
  @ApiResponseSwagger({
    status: 200,
    description: 'Campanha atualizada com sucesso.',
  })
  @ApiResponseSwagger({ status: 403, description: 'Acesso negado.' })
  @ApiResponseSwagger({ status: 404, description: 'Campanha não encontrada.' })
  @RequirePermissions('campaigns:update')
  async update(
    @Param('id') id: string,
    @Body(I18nZodValidationPipe(UpdateCampaignSchema))
    updateCampaignDto: UpdateCampaignDto,
  ) {
    return this.updateCampaignUseCase.execute({ ...updateCampaignDto, id });
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Excluir uma campanha' })
  @ApiParam({ name: 'id', description: 'ID da campanha (UUID)' })
  @ApiResponseSwagger({
    status: 204,
    description: 'Campanha excluída com sucesso.',
  })
  @ApiResponseSwagger({ status: 403, description: 'Acesso negado.' })
  @ApiResponseSwagger({ status: 404, description: 'Campanha não encontrada.' })
  @HttpCode(HttpStatus.NO_CONTENT)
  @RequirePermissions('campaigns:delete')
  async delete(@Param('id') id: string) {
    return this.deleteCampaignUseCase.execute(id);
  }
}
