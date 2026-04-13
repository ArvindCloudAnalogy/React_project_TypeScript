import type { FormEvent } from "react";
import type { Album, Music } from "../../types";

interface FeedSectionProps {
  musics: Music[];
  albums: Album[];
  loadingFeed: boolean;
  search: string;
  setSearch: (value: string) => void;
  onSearchSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  musicPage: number;
  totalMusicPages: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  isArtist: boolean;
  trackTitle: string;
  setTrackTitle: (value: string) => void;
  onTrackFileChange: (file: File | null) => void;
  onCreateMusic: (e: FormEvent<HTMLFormElement>) => Promise<void>;
  albumTitle: string;
  setAlbumTitle: (value: string) => void;
  albumMusics: string[];
  onToggleMusic: (id: string) => void;
  onCreateAlbum: (e: FormEvent<HTMLFormElement>) => Promise<void>;
}

export function FeedSection({
  musics,
  albums,
  loadingFeed,
  search,
  setSearch,
  onSearchSubmit,
  musicPage,
  totalMusicPages,
  onPrevPage,
  onNextPage,
  isArtist,
  trackTitle,
  setTrackTitle,
  onTrackFileChange,
  onCreateMusic,
  albumTitle,
  setAlbumTitle,
  albumMusics,
  onToggleMusic,
  onCreateAlbum,
}: FeedSectionProps) {
  return (
    <section className="grid gap-5 sm:gap-6 lg:grid-cols-[2fr_1fr]">
      <div className="glass-card p-6">
        <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <h2 className="text-xl font-bold">Latest Tracks</h2>
          <form className="flex w-full flex-col gap-2 sm:max-w-sm sm:flex-row" onSubmit={onSearchSubmit}>
            <input className="input" placeholder="Search tracks" value={search} onChange={(e) => setSearch(e.target.value)} />
            <button className="btn-secondary" type="submit">
              Search
            </button>
          </form>
        </div>

        {loadingFeed ? <p>Loading feed...</p> : null}

        <div className="grid gap-3">
          {musics.map((track) => (
            <article key={track._id} className="track-card">
              <div className="min-w-0 flex-1">
                <p className="font-bold">{track.title}</p>
                <p className="text-sm text-brand-faded">{track.artist?.username || "Unknown artist"}</p>
              </div>
              <audio controls src={track.uri} className="w-full sm:max-w-xs" />
            </article>
          ))}
          {!loadingFeed && musics.length === 0 ? <p>No tracks found.</p> : null}
        </div>

        <div className="mt-6 grid grid-cols-3 items-center gap-2 sm:flex sm:justify-between">
          <button className="btn-secondary" disabled={musicPage <= 1} onClick={onPrevPage}>
            Previous
          </button>
          <p className="text-center text-xs text-brand-faded sm:text-sm">
            Page {musicPage} of {totalMusicPages}
          </p>
          <button className="btn-secondary" disabled={musicPage >= totalMusicPages} onClick={onNextPage}>
            Next
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <section className="glass-card p-6">
          <h3 className="mb-4 text-lg font-bold">Albums</h3>
          <div className="space-y-2">
            {albums.map((album) => (
              <div key={album._id} className="rounded-xl border border-brand-border p-3">
                <p className="font-semibold">{album.title}</p>
                <p className="text-xs uppercase tracking-widest text-brand-faded">{album.artist?.username}</p>
              </div>
            ))}
            {albums.length === 0 ? <p className="text-sm text-brand-faded">No albums yet.</p> : null}
          </div>
        </section>

        {isArtist ? (
          <>
            <section className="glass-card p-6">
              <h3 className="mb-4 text-lg font-bold">Upload Track</h3>
              <form className="space-y-3" onSubmit={onCreateMusic}>
                <input className="input" placeholder="Track title" value={trackTitle} onChange={(e) => setTrackTitle(e.target.value)} required />
                <input className="input" type="file" accept="audio/*" onChange={(e) => onTrackFileChange(e.target.files?.[0] || null)} required />
                <button className="btn-primary w-full" type="submit">
                  Upload
                </button>
              </form>
            </section>

            <section className="glass-card p-6">
              <h3 className="mb-4 text-lg font-bold">Create Album</h3>
              <form className="space-y-3" onSubmit={onCreateAlbum}>
                <input className="input" placeholder="Album title" value={albumTitle} onChange={(e) => setAlbumTitle(e.target.value)} required />
                <div className="max-h-44 space-y-2 overflow-y-auto rounded-xl border border-brand-border p-3">
                  {musics.map((track) => (
                    <label key={track._id} className="flex items-center gap-2 text-sm">
                      <input checked={albumMusics.includes(track._id)} onChange={() => onToggleMusic(track._id)} type="checkbox" />
                      <span>{track.title}</span>
                    </label>
                  ))}
                  {musics.length === 0 ? <p className="text-sm text-brand-faded">Upload tracks first.</p> : null}
                </div>
                <button className="btn-primary w-full" type="submit">
                  Save Album
                </button>
              </form>
            </section>
          </>
        ) : null}
      </div>
    </section>
  );
}
