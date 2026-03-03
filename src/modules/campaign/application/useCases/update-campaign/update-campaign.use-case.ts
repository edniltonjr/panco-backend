import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';

import { UpdateCampaignDto } from './update-campaign.dto';
import { ICampaignsRepository } from '@modules/campaign/domain/repositories/campaign.repository.interface';
import { CAMPAIGNS_REPOSITORY } from '@modules/campaign/infra/repositories/campaign.constants';

interface UpdateCampaignUseCaseInput extends UpdateCampaignDto {
  id: string;
}

@Injectable()
export class UpdateCampaignUseCase {
  constructor(
    @Inject(CAMPAIGNS_REPOSITORY)
    private readonly campaignRepository: ICampaignsRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(dto: UpdateCampaignUseCaseInput): Promise<void> {
    const existingCampaign = await this.campaignRepository.findById(dto.id);

    if (!existingCampaign) {
      throw new NotFoundException(
        this.i18n.translate('errors.CAMPAIGN_NOT_FOUND'),
      );
    }

    await this.campaignRepository.update(dto.id, {
      name: dto.name,
      description: dto.description,
      startDate: dto.startDate,
      endDate: dto.endDate,
    });
  }
}
