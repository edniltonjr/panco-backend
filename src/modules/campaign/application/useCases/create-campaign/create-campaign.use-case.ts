import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';

import { CreateCampaignDto } from './create-campaign.dto';
import { ICampaignsRepository } from '@modules/campaign/domain/repositories/campaign.repository.interface';
import { CAMPAIGNS_REPOSITORY } from '@modules/campaign/infra/repositories/campaign.constants';

@Injectable()
export class CreateCampaignUseCase {
  constructor(
    @Inject(CAMPAIGNS_REPOSITORY)
    private readonly campaignRepository: ICampaignsRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(dto: CreateCampaignDto): Promise<void> {
    const existingCampaign = await this.campaignRepository.findByName(dto.name);

    if (existingCampaign) {
      throw new UnauthorizedException(
        this.i18n.translate('errors.CAMPAIGN_ALREADY_EXISTS'),
      );
    }

    await this.campaignRepository.create({
      name: dto.name,
      description: dto.description,
      startDate: dto.startDate,
      endDate: dto.endDate,
    });
  }
}
