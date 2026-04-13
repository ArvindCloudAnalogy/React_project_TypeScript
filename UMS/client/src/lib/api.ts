const base =
  import.meta.env.VITE_API_URL?.replace(/\/$/, '') ?? ''

function authHeader(_token: string | null): HeadersInit {
  const h: Record<string, string> = {
    'Content-Type': 'application/json',
  }
  return h
}

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
    this.name = 'ApiError'
  }
}

async function parseJson<T>(res: Response): Promise<T> {
  const text = await res.text()
  if (!text) return {} as T
  try {
    return JSON.parse(text) as T
  } catch {
    return {} as T
  }
}

export async function apiFetch<T>(
  path: string,
  options: RequestInit & { token?: string | null } = {}
): Promise<T> {
  const { token, ...init } = options
  const url = `${base}${path.startsWith('/') ? path : `/${path}`}`
  const res = await fetch(url, {
    ...init,
    credentials: 'include',
    headers: {
      ...authHeader(token ?? null),
      ...(init.headers as Record<string, string>),
    },
  })
  if (res.status === 204) return undefined as T
  const data = await parseJson<{ message?: string } & T>(res)
  if (!res.ok) {
    const msg =
      typeof data.message === 'string' ? data.message : res.statusText
    throw new ApiError(res.status, msg)
  }
  return data as T
}
