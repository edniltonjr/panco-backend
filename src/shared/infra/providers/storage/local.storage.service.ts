import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { StorageService } from './storage.service.interface';

const TMP_FOLDER = path.resolve(__dirname, '..', '..', '..', '..', 'tmp');
const UPLOADS_FOLDER = path.resolve(
  __dirname,
  '..',
  '..',
  '..',
  '..',
  'uploads',
);

@Injectable()
export class LocalStorageService implements StorageService {
  constructor() {
    if (!fs.existsSync(UPLOADS_FOLDER)) {
      fs.mkdirSync(UPLOADS_FOLDER, { recursive: true });
    }
  }

  async save(file: string, folder: string): Promise<string> {
    const destinationFolder = path.resolve(UPLOADS_FOLDER, folder);

    if (!fs.existsSync(destinationFolder)) {
      fs.mkdirSync(destinationFolder, { recursive: true });
    }

    await fs.promises.rename(
      path.resolve(TMP_FOLDER, file),
      path.resolve(destinationFolder, file),
    );

    return file;
  }

  async delete(file: string, folder: string): Promise<void> {
    const filename = path.resolve(UPLOADS_FOLDER, folder, file);

    try {
      await fs.promises.stat(filename);
      await fs.promises.unlink(filename);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return;
      }
      throw error;
    }
  }
}
