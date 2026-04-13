import type { AdminAlbum, AdminArtist, AdminTrack } from "../../types";

interface AdminDashboardProps {
  loadingAdmin: boolean;
  adminArtists: AdminArtist[];
  adminTracks: AdminTrack[];
  adminAlbums: AdminAlbum[];
  onRefresh: () => Promise<void>;
  onDeleteArtist: (id: string) => Promise<void>;
  onDeleteTrack: (id: string) => Promise<void>;
  onDeleteAlbum: (id: string) => Promise<void>;
}

export function AdminDashboard({
  loadingAdmin,
  adminArtists,
  adminTracks,
  adminAlbums,
  onRefresh,
  onDeleteArtist,
  onDeleteTrack,
  onDeleteAlbum,
}: AdminDashboardProps) {
  return (
    <section className="grid gap-6">
      <div className="glass-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">Admin Dashboard</h2>
          <button className="btn-secondary" onClick={() => void onRefresh()}>
            Refresh
          </button>
        </div>
        {loadingAdmin ? <p>Loading admin data...</p> : null}
        <p className="text-sm text-brand-faded">Manage artists, tracks, and albums.</p>
      </div>

      <div className="glass-card p-6">
        <h3 className="mb-4 text-lg font-bold">Artists ({adminArtists.length})</h3>
        <div className="space-y-2">
          {adminArtists.map((artist) => (
            <div key={artist._id} className="track-card">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{artist.username}</p>
                <p className="text-sm text-brand-faded">{artist.email}</p>
                <p className="text-xs uppercase tracking-widest text-brand-faded">
                  Tracks: {artist.trackCount} · Albums: {artist.albumCount}
                </p>
              </div>
              <button className="btn-secondary" onClick={() => void onDeleteArtist(artist._id)}>
                Delete Artist
              </button>
            </div>
          ))}
          {adminArtists.length === 0 ? <p className="text-sm text-brand-faded">No artists found.</p> : null}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="mb-4 text-lg font-bold">Tracks ({adminTracks.length})</h3>
        <div className="space-y-2">
          {adminTracks.map((track) => (
            <div key={track._id} className="track-card">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{track.title}</p>
                <p className="text-sm text-brand-faded">{track.artist?.username || "Unknown"}</p>
              </div>
              <button className="btn-secondary" onClick={() => void onDeleteTrack(track._id)}>
                Delete Track
              </button>
            </div>
          ))}
          {adminTracks.length === 0 ? <p className="text-sm text-brand-faded">No tracks found.</p> : null}
        </div>
      </div>

      <div className="glass-card p-6">
        <h3 className="mb-4 text-lg font-bold">Albums ({adminAlbums.length})</h3>
        <div className="space-y-2">
          {adminAlbums.map((album) => (
            <div key={album._id} className="track-card">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{album.title}</p>
                <p className="text-sm text-brand-faded">{album.artist?.username || "Unknown"}</p>
                <p className="text-xs uppercase tracking-widest text-brand-faded">Tracks inside: {album.musics?.length || 0}</p>
              </div>
              <button className="btn-secondary" onClick={() => void onDeleteAlbum(album._id)}>
                Delete Album
              </button>
            </div>
          ))}
          {adminAlbums.length === 0 ? <p className="text-sm text-brand-faded">No albums found.</p> : null}
        </div>
      </div>
    </section>
  );
}
