import type { FormEvent } from "react";
import type { UserRole } from "../../types";

interface AuthSectionProps {
  authMode: "login" | "register";
  setAuthMode: (mode: "login" | "register") => void;
  authLoading: boolean;
  emailOrUsername: string;
  setEmailOrUsername: (value: string) => void;
  password: string;
  setPassword: (value: string) => void;
  username: string;
  setUsername: (value: string) => void;
  email: string;
  setEmail: (value: string) => void;
  role: UserRole;
  setRole: (value: UserRole) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => Promise<void>;
}

export function AuthSection({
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
  onSubmit,
}: AuthSectionProps) {
  const isRegister = authMode === "register";

  return (
    <section className="glass-card mx-auto w-full max-w-3xl p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap gap-3">
        <button className={authMode === "login" ? "btn-primary" : "btn-secondary"} onClick={() => setAuthMode("login")}>
          Login
        </button>
        <button className={authMode === "register" ? "btn-primary" : "btn-secondary"} onClick={() => setAuthMode("register")}>
          Register
        </button>
      </div>

      <form className={`grid gap-4 ${isRegister ? "sm:grid-cols-2" : "grid-cols-1"}`} onSubmit={onSubmit}>
        {isRegister ? (
          <>
            <input className="input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
            <input className="input" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </>
        ) : (
          <input
            className="input sm:col-span-2"
            placeholder="Email or Username"
            value={emailOrUsername}
            onChange={(e) => setEmailOrUsername(e.target.value)}
            required
          />
        )}

        <input
          className={`input ${isRegister ? "" : "sm:col-span-2"}`}
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {isRegister ? (
          <select className="input" value={role} onChange={(e) => setRole(e.target.value as UserRole)}>
            <option value="user">Listener</option>
            <option value="artist">Artist</option>
          </select>
        ) : null}

        <button className={`btn-primary ${isRegister ? "sm:col-span-2" : ""}`} disabled={authLoading} type="submit">
          {authLoading ? "Please wait..." : authMode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>
    </section>
  );
}
