import { Campaign } from '@modules/campaign/domain/entities/campaign.entity';
import { Prisma, Campaign as PrismaCampaign } from '@prisma/client';
import { format } from 'date-fns-tz';

export class CampaignMapper {
  public static toEntity(
    raw: PrismaCampaign,
    timezone: string = 'UTC',
  ): Campaign {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return Campaign.create(
      {
        name: raw.slug,
        description: (raw as any).description ?? '',
        startDate: (raw as any).startDate ?? (raw as any).startsAt,
        endDate: (raw as any).endDate ?? (raw as any).endsAt,
        stages: [],
        createdAt: raw.createdAt
          ? (format(raw.createdAt, formatStr, { timeZone: timezone }) as any)
          : undefined,
        updatedAt: raw.updatedAt
          ? (format(raw.updatedAt, formatStr, { timeZone: timezone }) as any)
          : undefined,
      },
      raw.id,
    );
  }

  public static toPrismaModel(
    campaign: Campaign,
  ): Prisma.CampaignCreateInput {
    return {
      slug: campaign.name,
      startsAt: campaign.startDate,
      endsAt: campaign.endDate,
      status: 'DRAFT',
      config: {} as Prisma.JsonValue,
    };
  }

  public static toResponse(campaign: Campaign, timezone: string = 'UTC') {
    const formatStr = "yyyy-MM-dd'T'HH:mm:ssXXX";

    return {
      id: campaign.id,
      name: campaign.name,
      description: campaign.description,
      startDate: campaign.startDate,
      endDate: campaign.endDate,
      stages: campaign.stages,
      createdAt: campaign.createdAt
        ? format(campaign.createdAt, formatStr, { timeZone: timezone })
        : null,
      updatedAt: campaign.updatedAt
        ? format(campaign.updatedAt, formatStr, { timeZone: timezone })
        : null,
    };
  }
}
