import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { LocalStorageService } from './local.storage.service';
import { S3StorageService } from './s3.storage.service';

@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: 'StorageService',
      useFactory: (configService: ConfigService) => {
        const provider = configService.get<string>('STORAGE_PROVIDER');

        if (provider === 's3') {
          return new S3StorageService(configService);
        }

        return new S3StorageService(configService);
      },
      inject: [ConfigService],
    },
  ],
  exports: ['StorageService'],
})
export class StorageModule {}
