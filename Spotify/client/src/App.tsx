import { useEffect, useState } from "react";
import { AppHeader } from "./components/AppHeader";
import { AuthSection } from "./features/auth/AuthSection";
import { AdminDashboard } from "./features/admin/AdminDashboard";
import { useAdminDashboard } from "./features/admin/hooks/useAdminDashboard";
import { useAuth } from "./features/auth/hooks/useAuth";
import { FeedSection } from "./features/feed/FeedSection";
import { useFeed } from "./features/feed/hooks/useFeed";

function App() {
  const [info, setInfo] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"feed" | "admin">("feed");

  const auth = useAuth({ setInfo, setError });
  const feed = useFeed({ user: auth.user, setInfo, setError });
  const admin = useAdminDashboard({ isAdmin: auth.isAdmin, setInfo, setError });

  useEffect(() => {
    void auth.bootstrapSession();
  }, []);

  useEffect(() => {
    if (!auth.user) return;

    if (auth.isAdmin && activeTab === "admin") {
      void admin.loadAdminDashboard();
      return;
    }

    void feed.loadFeed();
  }, [auth.user, auth.isAdmin, activeTab, feed.musicPage]);

  async function handleLogout() {
    await auth.onLogout();
    feed.resetFeedState();
    admin.resetAdminState();
  }

  const isLoggedOut = !auth.user;

  return (
    <main className="min-h-[100svh] bg-brand-gradient px-3 py-4 text-brand-light sm:px-6 sm:py-8 lg:px-8">
      <div
        className={`mx-auto flex w-full flex-col gap-4 sm:gap-5 ${
          isLoggedOut ? "max-w-3xl justify-center py-4 sm:py-8" : "max-w-5xl"
        }`}
      >
        <AppHeader
          user={auth.user}
          headerText={auth.headerText}
          isAdmin={auth.isAdmin}
          activeTab={activeTab}
          onToggleTab={() => setActiveTab((tab) => (tab === "feed" ? "admin" : "feed"))}
          onLogout={handleLogout}
        />

        {!auth.user ? (
          <AuthSection
            authMode={auth.authMode}
            setAuthMode={auth.setAuthMode}
            authLoading={auth.authLoading}
            emailOrUsername={auth.emailOrUsername}
            setEmailOrUsername={auth.setEmailOrUsername}
            password={auth.password}
            setPassword={auth.setPassword}
            username={auth.username}
            setUsername={auth.setUsername}
            email={auth.email}
            setEmail={auth.setEmail}
            role={auth.role}
            setRole={auth.setRole}
            onSubmit={auth.onAuthSubmit}
          />
        ) : null}

        {auth.user && activeTab === "feed" ? (
          <FeedSection
            musics={feed.musics}
            albums={feed.albums}
            loadingFeed={feed.loadingFeed}
            search={feed.search}
            setSearch={feed.setSearch}
            onSearchSubmit={feed.onSearchSubmit}
            musicPage={feed.musicPage}
            totalMusicPages={feed.totalMusicPages}
            onPrevPage={() => feed.setMusicPage((p) => Math.max(1, p - 1))}
            onNextPage={() => feed.setMusicPage((p) => Math.min(feed.totalMusicPages, p + 1))}
            isArtist={auth.isArtist}
            trackTitle={feed.trackTitle}
            setTrackTitle={feed.setTrackTitle}
            onTrackFileChange={feed.setTrackFile}
            onCreateMusic={feed.onCreateMusic}
            albumTitle={feed.albumTitle}
            setAlbumTitle={feed.setAlbumTitle}
            albumMusics={feed.albumMusics}
            onToggleMusic={feed.toggleMusicSelection}
            onCreateAlbum={feed.onCreateAlbum}
          />
        ) : null}

        {auth.user && auth.isAdmin && activeTab === "admin" ? (
          <AdminDashboard
            loadingAdmin={admin.loadingAdmin}
            adminArtists={admin.adminArtists}
            adminTracks={admin.adminTracks}
            adminAlbums={admin.adminAlbums}
            onRefresh={admin.loadAdminDashboard}
            onDeleteArtist={admin.onDeleteArtist}
            onDeleteTrack={admin.onDeleteTrack}
            onDeleteAlbum={admin.onDeleteAlbum}
          />
        ) : null}

        {info ? <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/15 p-3 text-sm">{info}</p> : null}
        {error ? <p className="rounded-xl border border-red-400/30 bg-red-500/15 p-3 text-sm">{error}</p> : null}
      </div>
    </main>
  );
}

export default App;
