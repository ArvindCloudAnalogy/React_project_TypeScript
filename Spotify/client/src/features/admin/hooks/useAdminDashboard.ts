import { useState } from "react";
import {
  deleteAdminAlbum,
  deleteAdminArtist,
  deleteAdminTrack,
  getAdminAlbums,
  getAdminArtists,
  getAdminTracks,
} from "../../../api";
import type { AdminAlbum, AdminArtist, AdminTrack } from "../../../types";

interface UseAdminDashboardOptions {
  isAdmin: boolean;
  setInfo: (message: string) => void;
  setError: (message: string) => void;
}

export function useAdminDashboard({ isAdmin, setInfo, setError }: UseAdminDashboardOptions) {
  const [adminArtists, setAdminArtists] = useState<AdminArtist[]>([]);
  const [adminTracks, setAdminTracks] = useState<AdminTrack[]>([]);
  const [adminAlbums, setAdminAlbums] = useState<AdminAlbum[]>([]);
  const [loadingAdmin, setLoadingAdmin] = useState(false);

  async function loadAdminDashboard() {
    if (!isAdmin) return;

    setLoadingAdmin(true);
    setError("");
    try {
      const [artistsData, tracksData, albumsData] = await Promise.all([
        getAdminArtists(),
        getAdminTracks(),
        getAdminAlbums(),
      ]);

      setAdminArtists(artistsData.artists);
      setAdminTracks(tracksData.tracks);
      setAdminAlbums(albumsData.albums);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load admin dashboard");
    } finally {
      setLoadingAdmin(false);
    }
  }

  async function onDeleteArtist(artistId: string) {
    try {
      const data = await deleteAdminArtist(artistId);
      setInfo(data.message);
      setError("");
      await loadAdminDashboard();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete artist");
    }
  }

  async function onDeleteTrack(trackId: string) {
    try {
      const data = await deleteAdminTrack(trackId);
      setInfo(data.message);
      setError("");
      await loadAdminDashboard();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete track");
    }
  }

  async function onDeleteAlbum(albumId: string) {
    try {
      const data = await deleteAdminAlbum(albumId);
      setInfo(data.message);
      setError("");
      await loadAdminDashboard();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to delete album");
    }
  }

  function resetAdminState() {
    setAdminArtists([]);
    setAdminTracks([]);
    setAdminAlbums([]);
  }

  return {
    adminArtists,
    adminTracks,
    adminAlbums,
    loadingAdmin,
    loadAdminDashboard,
    onDeleteArtist,
    onDeleteTrack,
    onDeleteAlbum,
    resetAdminState,
  };
}
