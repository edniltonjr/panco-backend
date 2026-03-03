import { Entity } from '@shared/core/entity';

export interface CampaignProps {
  name: string;
  description?: string;
  startDate: Date;
  endDate: Date;
  stages?: any[];
  createdAt?: Date;
  updatedAt?: Date;
}

export class Campaign extends Entity<CampaignProps> {
  private constructor(props: CampaignProps, id?: string) {
    super(props, id);
  }

  public static create(props: CampaignProps, id?: string): Campaign {
    if (!props.name || props.name.trim().length < 2) {
      throw new Error(
        'O nome da campanha é obrigatório e deve ter pelo menos 2 caracteres.',
      );
    }

    if (!props.startDate) {
      throw new Error('A data de início é obrigatória.');
    }

    if (!props.endDate) {
      throw new Error('A data de término é obrigatória.');
    }

    if (props.endDate <= props.startDate) {
      throw new Error('A data de término deve ser maior que a data de início.');
    }

    const campaignProps: CampaignProps = {
      ...props,
      description: props.description ?? '',
      createdAt: props.createdAt ?? new Date(),
      updatedAt: props.updatedAt ?? new Date(),
    };

    return new Campaign(campaignProps, id);
  }

  public get name(): string {
    return this.props.name;
  }

  public get description(): string | undefined {
    return this.props.description;
  }

  public get startDate(): Date {
    return this.props.startDate;
  }

  public get endDate(): Date {
    return this.props.endDate;
  }

  public get createdAt(): Date | undefined {
    return this.props.createdAt;
  }

  public get updatedAt(): Date | undefined {
    return this.props.updatedAt;
  }

  public get stages(): any[] | undefined {
    return this.props.stages;
  }
}
