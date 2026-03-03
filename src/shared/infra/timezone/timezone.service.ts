import { Injectable, Scope } from '@nestjs/common';

@Injectable({ scope: Scope.REQUEST })
export class TimezoneService {
  private timezone = 'UTC';

  setTimezone(tz: string) {
    this.timezone = tz || 'UTC';
  }

  getTimezone(): string {
    return this.timezone;
  }
}
