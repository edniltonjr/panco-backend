import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { I18nTranslations } from 'src/i18n/i18n.generated';

import { ICampaignsRepository } from '@modules/campaign/domain/repositories/campaign.repository.interface';
import { CAMPAIGNS_REPOSITORY } from '@modules/campaign/infra/repositories/campaign.constants';

@Injectable()
export class DeleteCampaignUseCase {
  constructor(
    @Inject(CAMPAIGNS_REPOSITORY)
    private readonly campaignRepository: ICampaignsRepository,
    private readonly i18n: I18nService<I18nTranslations>,
  ) {}

  async execute(id: string): Promise<void> {
    const existingCampaign = await this.campaignRepository.findById(id);

    if (!existingCampaign) {
      throw new NotFoundException(
        this.i18n.translate('errors.CAMPAIGN_NOT_FOUND'),
      );
    }

    await this.campaignRepository.delete(id);
  }
}
