import {
  DeleteObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as fs from 'fs';
import { lookup } from 'mime-types';
import * as path from 'path';
import { StorageService } from './storage.service.interface';

const TMP_FOLDER = path.resolve(process.cwd(), 'tmp');

@Injectable()
export class S3StorageService implements StorageService {
  private readonly client: S3Client;

  constructor(private readonly configService: ConfigService) {
    this.client = new S3Client({
      region: this.configService.get<string>('AWS_BUCKET_REGION'),
      credentials: {
        accessKeyId: this.configService.get<string>('AWS_ACCESS_KEY_ID'),
        secretAccessKey: this.configService.get<string>(
          'AWS_SECRET_ACCESS_KEY',
        ),
      },
    });
  }

  async save(file: string, folder: string): Promise<string> {
    const originalName = path.resolve(TMP_FOLDER, file);

    // 1. Lê o arquivo temporário
    const fileContent = await fs.promises.readFile(originalName);
    const contentType: string =
      lookup(originalName) || 'application/octet-stream';

    const bucket = this.configService.get<string>('AWS_BUCKET_NAME');
    const region = this.configService.get<string>('AWS_BUCKET_REGION');

    // 2. Envia para o S3
    const command = new PutObjectCommand({
      Bucket: bucket,
      Key: `${folder}/${file}`,
      Body: fileContent,
      ContentType: contentType,
    });

    await this.client.send(command);

    // 3. Remove o arquivo temporário
    await fs.promises.unlink(originalName);

    const cdnBaseUrl = this.configService.get<string>('CDN_BASE_URL');
    return `${cdnBaseUrl}/${folder}/${file}`;
  }

  async delete(file: string, folder: string): Promise<void> {
    const command = new DeleteObjectCommand({
      Bucket: this.configService.get<string>('AWS_BUCKET_NAME'),
      Key: `${folder}/${file}`,
    });

    await this.client.send(command);
  }
}
