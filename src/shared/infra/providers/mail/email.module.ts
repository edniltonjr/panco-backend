import { Global, Module } from '@nestjs/common';
import { DilisEmailService } from './dilismail.email.service';
import { HttpModule } from '@nestjs/axios';
import { ConfigModule } from '@nestjs/config';

@Global()
@Module({
  imports: [HttpModule, ConfigModule],
  providers: [
    {
      provide: 'MAIL_PROVIDER',
      useClass: DilisEmailService,
    },
  ],
  exports: ['MAIL_PROVIDER'],
})
export class EmailModule {}
