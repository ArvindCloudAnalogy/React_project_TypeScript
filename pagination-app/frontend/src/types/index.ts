export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  department: string;
  joinDate: string;
  status: "active" | "inactive" | "pending";
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface QueryParams {
  page: number;
  limit: number;
  search: string;
  department: string;
  status: string;
  sortBy: keyof User;
  sortOrder: "asc" | "desc";
}
