import { Campaign } from '../entities/campaign.entity';

export interface CreateCampaignDto {
  name: string;
  description?: string;
  startDate: Date;
  endDate: Date;
}

export interface CampaignResponseDto {
  id: string;
  name: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  createdAt: string;
  updatedAt: string;
}

export interface PaginatedResult<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
}

export interface CampaignFiltersDto {
  name?: string;
  description?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface ICampaignsRepository {
  create(data: CreateCampaignDto): Promise<void>;
  listAll(
    page: number,
    limit: number,
    filters?: CampaignFiltersDto,
  ): Promise<PaginatedResult<CampaignResponseDto>>;
  findById(id: string): Promise<Campaign | null>;
  findByName(name: string): Promise<Campaign | null>;
  update(id: string, data: Partial<CreateCampaignDto>): Promise<void>;
  delete(id: string): Promise<void>;
  findActiveCampaign(): Promise<Campaign | null>;
}
