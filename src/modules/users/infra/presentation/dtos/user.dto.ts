import { format, toZonedTime } from 'date-fns-tz';
import { User } from '@modules/users/domain/entities/user.entity';

export class UserDto {
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;

  constructor(user: User, timezone: string) {
    this.name = user.name;
    this.email = user.email;

    this.createdAt = format(
      toZonedTime(user.createdAt, timezone),
      'yyyy-MM-dd HH:mm:ssXXX',
      { timeZone: timezone },
    );

    this.updatedAt = format(
      toZonedTime(user.updatedAt, timezone),
      'yyyy-MM-dd HH:mm:ssXXX',
      { timeZone: timezone },
    );
  }
}
