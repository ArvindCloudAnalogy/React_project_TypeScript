import type { AdminAlbum, AdminArtist, AdminTrack, Album, MusicResponse, User, UserRole } from "../types";

const API_BASE = import.meta.env.VITE_API_URL || "/api";

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Request failed");
  }

  return data as T;
}

export async function register(payload: {
  username: string;
  email: string;
  password: string;
  role: UserRole;
}) {
  return request<{ user: User; message: string }>("/auth/register", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function login(payload: {
  emailOrUsername: string;
  password: string;
}) {
  const field = payload.emailOrUsername.includes("@") ? "email" : "username";

  return request<{ user: User; message: string }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ [field]: payload.emailOrUsername, password: payload.password }),
  });
}

export async function logout() {
  return request<{ message: string }>("/auth/logout", {
    method: "POST",
  });
}

export async function me() {
  return request<{ user: User }>("/auth/me");
}

export async function getMusic(params: { page?: number; limit?: number; search?: string }) {
  const query = new URLSearchParams();
  if (params.page) query.append("page", String(params.page));
  if (params.limit) query.append("limit", String(params.limit));
  if (params.search) query.append("search", params.search);

  return request<MusicResponse>(`/music?${query.toString()}`);
}

export async function getAlbums() {
  return request<{ albums: Album[] }>("/music/albums");
}

export async function createMusic(payload: { title: string; file: File }) {
  const formData = new FormData();
  formData.append("title", payload.title);
  formData.append("music", payload.file);

  const response = await fetch(`${API_BASE}/music`, {
    method: "POST",
    credentials: "include",
    body: formData,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || "Unable to upload music");
  }

  return data as { message: string };
}

export async function createAlbum(payload: { title: string; musics: string[] }) {
  return request<{ message: string }>("/music/albums", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function getAdminArtists() {
  return request<{ artists: AdminArtist[] }>("/admin/artists");
}

export async function getAdminTracks() {
  return request<{ tracks: AdminTrack[] }>("/admin/tracks");
}

export async function getAdminAlbums() {
  return request<{ albums: AdminAlbum[] }>("/admin/albums");
}

export async function deleteAdminArtist(artistId: string) {
  return request<{ message: string }>(`/admin/artists/${artistId}`, {
    method: "DELETE",
  });
}

export async function deleteAdminTrack(trackId: string) {
  return request<{ message: string }>(`/admin/tracks/${trackId}`, {
    method: "DELETE",
  });
}

export async function deleteAdminAlbum(albumId: string) {
  return request<{ message: string }>(`/admin/albums/${albumId}`, {
    method: "DELETE",
  });
}
