export type UserRole = "user" | "artist" | "admin";

export interface User {
  id: string;
  username: string;
  email: string;
  role: UserRole;
}

export interface ArtistSummary {
  _id: string;
  username: string;
  email: string;
}

export interface Music {
  _id: string;
  title: string;
  uri: string;
  artist: ArtistSummary;
  createdAt?: string;
}

export interface Album {
  _id: string;
  title: string;
  artist: ArtistSummary;
  musics?: Music[];
  createdAt?: string;
}

export interface MusicResponse {
  musics: Music[];
  total: number;
  page: number;
  totalPages: number;
}

export interface AdminArtist {
  _id: string;
  username: string;
  email: string;
  role: UserRole;
  trackCount: number;
  albumCount: number;
  createdAt?: string;
}

export interface AdminTrack extends Music {}

export interface AdminAlbum extends Album {}
