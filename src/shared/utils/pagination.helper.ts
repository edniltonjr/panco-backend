import { Request } from 'express';

interface PaginationParams {
  total: number;
  page: number;
  limit: number;
  req: Request;
  endpoint: string;
}

export function createPaginationResponse({
  total,
  page,
  limit,
  req,
  endpoint,
}: PaginationParams) {
  const baseUrl = `${req.protocol}://${req.get('host')}/${endpoint}`;
  const totalPages = Math.ceil(total / limit);

  const metadata = {
    totalItems: total,
    itemsPerPage: limit,
    currentPage: page,
    totalPages,
  };

  const links = {
    self: `${baseUrl}?page=${page}&limit=${limit}`,
    first: `${baseUrl}?page=1&limit=${limit}`,
    last: `${baseUrl}?page=${totalPages}&limit=${limit}`,
    next:
      page < totalPages ? `${baseUrl}?page=${page + 1}&limit=${limit}` : null,
    prev: page > 1 ? `${baseUrl}?page=${page - 1}&limit=${limit}` : null,
  };

  return { metadata, links };
}
