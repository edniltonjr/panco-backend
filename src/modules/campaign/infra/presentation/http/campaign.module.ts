import { Global, Module } from '@nestjs/common';
import { PrismaModule } from '@shared/infra/database/prisma/prisma.module';
import { TimezoneModule } from '@shared/infra/timezone/timezone.module';
import { CampaignsController } from './campaign.controller';
import { CreateCampaignUseCase } from '@modules/campaign/application/useCases/create-campaign/create-campaign.use-case';
import { CAMPAIGNS_REPOSITORY } from '../../repositories/campaign.constants';
import { CampaignPrismaRepository } from '../../repositories/campaign.prisma.repository';
import { ListCampaignsUseCase } from '@modules/campaign/application/useCases/list-campaigns/list-campaigns.use-case';
import { UpdateCampaignUseCase } from '@modules/campaign/application/useCases/update-campaign/update-campaign.use-case';
import { DeleteCampaignUseCase } from '@modules/campaign/application/useCases/delete-campaign/delete-campaign.use-case';
import { PermissionModule } from '@modules/rbac/infra/presentation/http/permissions.module';

@Global()
@Module({
  imports: [PrismaModule, TimezoneModule, PermissionModule],
  controllers: [CampaignsController],
  providers: [
    CreateCampaignUseCase,
    ListCampaignsUseCase,
    UpdateCampaignUseCase,
    DeleteCampaignUseCase,
    {
      provide: CAMPAIGNS_REPOSITORY,
      useClass: CampaignPrismaRepository,
    },
  ],
  exports: [CAMPAIGNS_REPOSITORY],
})
export class CampaignModule {}
