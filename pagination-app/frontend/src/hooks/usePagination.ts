import { useState, useEffect, useCallback, useRef } from "react";
import { fetchUsers } from "../api/users";
import type { PaginatedResponse, QueryParams, User } from "../types";

const DEFAULT_PARAMS: QueryParams = {
  page: 1,
  limit: 10,
  search: "",
  department: "",
  status: "",
  sortBy: "id",
  sortOrder: "asc",
};

export function usePagination() {
  const [params, setParams] = useState<QueryParams>(DEFAULT_PARAMS);
  const [response, setResponse] = useState<PaginatedResponse<User> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const load = useCallback(async (p: QueryParams) => {
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    setLoading(true);
    setError(null);
    try {
      const data = await fetchUsers(p);
      setResponse(data);
    } catch (err) {
      if (err instanceof Error && err.name !== "AbortError") {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(params);
  }, [params, load]);

  const goToPage = (page: number) => setParams((p) => ({ ...p, page }));
  const setLimit = (limit: number) => setParams((p) => ({ ...p, limit, page: 1 }));
  const setSearch = (search: string) => setParams((p) => ({ ...p, search, page: 1 }));
  const setDepartment = (department: string) => setParams((p) => ({ ...p, department, page: 1 }));
  const setStatus = (status: string) => setParams((p) => ({ ...p, status, page: 1 }));
  const setSort = (sortBy: keyof User) =>
    setParams((p) => ({
      ...p,
      sortBy,
      sortOrder: p.sortBy === sortBy && p.sortOrder === "asc" ? "desc" : "asc",
      page: 1,
    }));

  return {
    params,
    response,
    loading,
    error,
    goToPage,
    setLimit,
    setSearch,
    setDepartment,
    setStatus,
    setSort,
  };
}
