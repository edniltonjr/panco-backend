export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
}

export type ApiLinks = Partial<Record<'self' | 'next' | 'prev', string>>;

export class ApiResponse<T> {
  constructor(
    public readonly data: T,
    public readonly meta?: PaginationMeta | Record<string, unknown>,
    public readonly links?: ApiLinks,
  ) {}
}
