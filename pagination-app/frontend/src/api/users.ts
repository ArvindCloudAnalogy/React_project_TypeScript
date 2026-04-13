import type { PaginatedResponse, QueryParams, User } from "../types";

const BASE_URL = "/api";

export async function fetchUsers(params: QueryParams): Promise<PaginatedResponse<User>> {
  const query = new URLSearchParams({
    page: String(params.page),
    limit: String(params.limit),
    search: params.search,
    department: params.department,
    status: params.status,
    sortBy: params.sortBy,
    sortOrder: params.sortOrder,
  });

  const res = await fetch(`${BASE_URL}/users?${query}`);
  if (!res.ok) throw new Error(`HTTP error ${res.status}`);
  return res.json();
}

export async function fetchDepartments(): Promise<string[]> {
  const res = await fetch(`${BASE_URL}/departments`);
  if (!res.ok) throw new Error(`HTTP error ${res.status}`);
  return res.json();
}
