import { useState, type FormEvent } from "react";
import { createAlbum, createMusic, getAlbums, getMusic } from "../../../api";
import type { Album, Music, User } from "../../../types";

const PAGE_SIZE = 8;

interface UseFeedOptions {
  user: User | null;
  setInfo: (message: string) => void;
  setError: (message: string) => void;
}

export function useFeed({ user, setInfo, setError }: UseFeedOptions) {
  const [musics, setMusics] = useState<Music[]>([]);
  const [albums, setAlbums] = useState<Album[]>([]);
  const [musicPage, setMusicPage] = useState(1);
  const [totalMusicPages, setTotalMusicPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loadingFeed, setLoadingFeed] = useState(false);

  const [trackTitle, setTrackTitle] = useState("");
  const [trackFile, setTrackFile] = useState<File | null>(null);
  const [albumTitle, setAlbumTitle] = useState("");
  const [albumMusics, setAlbumMusics] = useState<string[]>([]);

  async function loadFeed(customSearch?: string, pageOverride?: number) {
    if (!user) return;

    setLoadingFeed(true);
    setError("");
    try {
      const searchTerm = customSearch ?? search;
      const [musicData, albumData] = await Promise.all([
        getMusic({ page: pageOverride ?? musicPage, limit: PAGE_SIZE, search: searchTerm }),
        getAlbums(),
      ]);

      setMusics(musicData.musics);
      setAlbums(albumData.albums);
      setTotalMusicPages(Math.max(1, musicData.totalPages || 1));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load feed");
    } finally {
      setLoadingFeed(false);
    }
  }

  async function onSearchSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMusicPage(1);
    await loadFeed(search, 1);
  }

  async function onCreateMusic(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!trackFile) {
      setError("Please select an audio file");
      return;
    }

    try {
      await createMusic({ title: trackTitle, file: trackFile });
      setInfo("Track uploaded");
      setError("");
      setTrackTitle("");
      setTrackFile(null);
      await loadFeed();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to upload track");
    }
  }

  async function onCreateAlbum(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    try {
      await createAlbum({ title: albumTitle, musics: albumMusics });
      setInfo("Album created");
      setError("");
      setAlbumTitle("");
      setAlbumMusics([]);
      await loadFeed();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to create album");
    }
  }

  function toggleMusicSelection(id: string) {
    setAlbumMusics((prev) =>
      prev.includes(id) ? prev.filter((trackId) => trackId !== id) : [...prev, id],
    );
  }

  function resetFeedState() {
    setMusics([]);
    setAlbums([]);
    setTrackTitle("");
    setTrackFile(null);
    setAlbumTitle("");
    setAlbumMusics([]);
    setSearch("");
    setMusicPage(1);
    setTotalMusicPages(1);
  }

  return {
    musics,
    albums,
    musicPage,
    setMusicPage,
    totalMusicPages,
    search,
    setSearch,
    loadingFeed,
    trackTitle,
    setTrackTitle,
    setTrackFile,
    albumTitle,
    setAlbumTitle,
    albumMusics,
    loadFeed,
    onSearchSubmit,
    onCreateMusic,
    onCreateAlbum,
    toggleMusicSelection,
    resetFeedState,
  };
}
