import { Inject, Injectable } from '@nestjs/common';
import { I18nLoader, I18N_LOADER_OPTIONS } from 'nestjs-i18n';
import * as fs from 'fs/promises';
import * as path from 'path';

@Injectable()
export class I18nTsLoader implements I18nLoader {
  constructor(
    @Inject(I18N_LOADER_OPTIONS)
    private readonly options: { path: string; watch?: boolean },
  ) {}

  async languages(): Promise<string[]> {
    try {
      const items = await fs.readdir(this.options.path, {
        withFileTypes: true,
      });

      return items.filter((item) => item.isDirectory()).map((dir) => dir.name);
    } catch (e) {
      if (e.code === 'ENOENT') {
        return [];
      }
      throw e;
    }
  }

  async load(): Promise<any> {
    const languages = {};
    const baseDir = this.options.path;

    try {
      const langFolders = await this.languages();

      for (const lang of langFolders) {
        languages[lang] = {};
        const langPath = path.join(baseDir, lang);
        const namespaceFiles = await fs.readdir(langPath);

        for (const file of namespaceFiles) {
          if (path.extname(file) === '.ts' && !file.endsWith('.d.ts')) {
            const namespace = path.basename(file, '.ts');
            const module = await import(path.join(langPath, file));
            languages[lang][namespace] = module.default;
          }
        }
      }
      return languages;
    } catch (e) {
      if (e.code === 'ENOENT') {
        return {};
      }
      throw e;
    }
  }
}
