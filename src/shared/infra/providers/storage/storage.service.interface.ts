export interface StorageService {
  save(file: string, folder: string): Promise<string>;
  delete(file: string, folder: string): Promise<void>;
}
