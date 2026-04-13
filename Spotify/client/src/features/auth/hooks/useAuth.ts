import { useMemo, useState, type FormEvent } from "react";
import { login, logout, me, register } from "../../../api";
import type { User, UserRole } from "../../../types";

interface UseAuthOptions {
  setInfo: (message: string) => void;
  setError: (message: string) => void;
}

export function useAuth({ setInfo, setError }: UseAuthOptions) {
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "register">("login");
  const [authLoading, setAuthLoading] = useState(false);

  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<UserRole>("user");

  const isArtist = user?.role === "artist";
  const isAdmin = user?.role === "admin";

  const headerText = useMemo(() => {
    if (!user) {
      return "Sign in to stream and manage your tracks.";
    }
    return isArtist
      ? "Publish tracks, bundle albums, and share your sound."
      : "Discover fresh tracks and explore artist albums.";
  }, [isArtist, user]);

  async function bootstrapSession() {
    try {
      const data = await me();
      setUser(data.user);
    } catch {
      setUser(null);
    }
  }

  async function onAuthSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setAuthLoading(true);
    setError("");
    setInfo("");

    try {
      if (authMode === "login") {
        const data = await login({ emailOrUsername, password });
        setUser(data.user);
        setInfo(data.message);
      } else {
        const data = await register({ username, email, password, role });
        setUser(data.user);
        setInfo(data.message);
      }

      setEmailOrUsername("");
      setPassword("");
      setUsername("");
      setEmail("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Auth request failed");
    } finally {
      setAuthLoading(false);
    }
  }

  async function onLogout() {
    try {
      await logout();
      setUser(null);
      setInfo("Logged out successfully");
      setError("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to logout");
    }
  }

  return {
    user,
    setUser,
    authMode,
    setAuthMode,
    authLoading,
    emailOrUsername,
    setEmailOrUsername,
    password,
    setPassword,
    username,
    setUsername,
    email,
    setEmail,
    role,
    setRole,
    isArtist,
    isAdmin,
    headerText,
    bootstrapSession,
    onAuthSubmit,
    onLogout,
  };
}
