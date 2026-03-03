import { Injectable } from '@nestjs/common';
import { Campaign } from '@modules/campaign/domain/entities/campaign.entity';
import {
  CampaignFiltersDto,
  CampaignResponseDto,
  CreateCampaignDto,
  ICampaignsRepository,
  PaginatedResult,
} from '@modules/campaign/domain/repositories/campaign.repository.interface';
import { PrismaService } from '@shared/infra/database/prisma/prisma.service';
import { TimezoneService } from '@shared/infra/timezone/timezone.service';
import { CampaignMapper } from '@modules/campaign/application/mappers/campaign.mapper';
import { Prisma } from '@prisma/client';

@Injectable()
export class CampaignPrismaRepository implements ICampaignsRepository {
  constructor(
    private readonly prismaService: PrismaService,
    private readonly timezoneService: TimezoneService,
  ) {}
  async findActiveCampaign(): Promise<Campaign | null> {
    const now = new Date();

    const campaignRaw = await this.prismaService.campaign.findFirst({
      where: {
        startsAt: { lte: now },
        endsAt: { gte: now },
      },
      orderBy: { startsAt: 'asc' },
    });

    if (!campaignRaw) {
      return null;
    }

    return CampaignMapper.toEntity(
      campaignRaw,
      this.timezoneService.getTimezone(),
    );
  }

  async create(data: CreateCampaignDto): Promise<void> {
    const campaignEntity = Campaign.create(data);
    const rawData = CampaignMapper.toPrismaModel(campaignEntity);

    await this.prismaService.campaign.create({
      data: rawData,
    });
  }

  async listAll(
    page: number,
    limit: number,
    filters: CampaignFiltersDto = {},
  ): Promise<PaginatedResult<CampaignResponseDto>> {
    const where: any = {};

    if (filters.name) {
      where.slug = { contains: filters.name, mode: 'insensitive' };
    }

    if (filters.startDate) {
      where.startsAt = { gte: filters.startDate };
    }

    if (filters.endDate) {
      where.endsAt = { lte: filters.endDate };
    }

    const [campaignsRaw, total] = await this.prismaService.$transaction([
      this.prismaService.campaign.findMany({
        where,
        skip: (page - 1) * limit,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),
      this.prismaService.campaign.count({ where }),
    ]);

    const timezone = this.timezoneService.getTimezone();

    const items = campaignsRaw
      .map((campaign) => CampaignMapper.toEntity(campaign, timezone))
      .map((campaign) => CampaignMapper.toResponse(campaign, timezone));

    return {
      items,
      total,
      page,
      limit,
    };
  }

  async findById(id: string): Promise<Campaign | null> {
    const campaignRaw = await this.prismaService.campaign.findUnique({
      where: { id },
    });

    if (!campaignRaw) {
      return null;
    }

    return CampaignMapper.toEntity(
      campaignRaw,
      this.timezoneService.getTimezone(),
    );
  }

  async findByName(name: string): Promise<Campaign | null> {
    const campaignRaw = await this.prismaService.campaign.findFirst({
      where: { slug: name },
    });

    if (!campaignRaw) {
      return null;
    }

    return CampaignMapper.toEntity(
      campaignRaw,
      this.timezoneService.getTimezone(),
    );
  }

  async update(id: string, data: Partial<CreateCampaignDto>): Promise<void> {
    await this.prismaService.campaign.update({
      where: { id },
      data,
    });
  }

  async delete(id: string): Promise<void> {
    await this.prismaService.campaign.delete({
      where: { id },
    });
  }
}
