import { Campaign } from '@modules/campaign/domain/entities/campaign.entity';
import { Request } from 'express';

export interface RequestWithUser extends Request {
  user: {
    id: string;
    email: string;
    roles?: string[];
    permissions?: string[];
  };
  campaign?: Campaign | null;
}
