import { Inject, Injectable } from '@nestjs/common';
import {
  CampaignFiltersDto,
  CampaignResponseDto,
  ICampaignsRepository,
  PaginatedResult,
} from '@modules/campaign/domain/repositories/campaign.repository.interface';
import { CAMPAIGNS_REPOSITORY } from '@modules/campaign/infra/repositories/campaign.constants';

@Injectable()
export class ListCampaignsUseCase {
  constructor(
    @Inject(CAMPAIGNS_REPOSITORY)
    private readonly campaignRepository: ICampaignsRepository,
  ) {}

  async execute(
    page: number,
    limit: number,
    filters?: CampaignFiltersDto,
  ): Promise<PaginatedResult<CampaignResponseDto>> {
    return this.campaignRepository.listAll(page, limit, filters);
  }
}
