import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function RegisterPage() {
    const { register } = useAuth();
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirm, setConfirm] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [showPass, setShowPass] = useState(false);

    const strength = password.length === 0 ? 0
        : password.length < 6 ? 1
            : password.length < 10 ? 2
                : 3;

    const strengthLabel = ["", "Weak", "Good", "Strong"];
    const strengthColor = ["", "bg-red-500", "bg-yellow-400", "bg-emerald-500"];
    const strengthText = ["", "text-red-400", "text-yellow-400", "text-emerald-400"];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (!name || !email || !password || !confirm) {
            setError("All fields are required.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters.");
            return;
        }
        if (password !== confirm) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);
        try {
            await register(name, email, password);
            navigate("/");
        } catch (err: any) {
            setError(err?.response?.data?.message || "Registration failed. Try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-blue-50 flex items-center justify-center px-4 font-serif relative overflow-hidden">


            <div className="absolute inset-0 opacity-[0.04]"

            />


            <div className="absolute  bg-teal-500 rounded-full opacity-10 blur-[120px] pointer-events-none" />
            <div className="absolute  bg-emerald-400 rounded-full opacity-10 blur-[100px] pointer-events-none" />

            <div className="relative z-10 w-full max-w-md py-8">


                <div className="mb-8 text-center">

                    <h1 className="text-3xl font-bold tracking-tight text-black">Create account</h1>
                    <p className="text-zinc-00 text-sm mt-2 tracking-wide">Start organizing your tasks today</p>
                </div>


                <div className="bg-white/80 backdrop-blur-md border border-zinc-200 rounded-2xl p-8 shadow-2xl">


                    {error && (
                        <div className="mb-5 flex items-start gap-3 bg-red-500/10 border border-red-500/30 text-red-400 rounded-xl px-4 py-3 text-sm">
                            <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            {error}
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-5">


                        <div>
                            <label className="block text-sm text-gray-900 uppercase tracking-widest mb-2">
                                Full Name
                            </label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your Name"
                                className="w-full  border border-zinc-700 rounded-xl px-4 py-3 text-black text-xl placeholder-zinc-300
                  focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all duration-200"
                            />
                        </div>


                        <div>
                            <label className="block text-sm text-gray-900 uppercase tracking-widest mb-2">
                                Email Address
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="enter your mail"
                                className="w-full  border border-zinc-700 rounded-xl px-4 py-3 text-black text-xl placeholder-zinc-300
                  focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all duration-200"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-gray-900 uppercase tracking-widest mb-2">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPass ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Min. 6 characters"
                                    className="w-full  border border-zinc-700 rounded-xl px-4 py-3 text-black text-xl placeholder-zinc-300
                  focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all duration-200"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-800 hover:text-zinc-800 transition-colors"
                                >
                                    {showPass ? (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                        </svg>
                                    ) : (
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>

                            {password.length > 0 && (
                                <div className="mt-2">
                                    <div className="flex gap-1 h-1">
                                        {[1, 2, 3].map((i) => (
                                            <div
                                                key={i}
                                                className={`flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor[strength] : "bg-zinc-700"
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <p className={`text-xs mt-1 ${strengthText[strength]}`}>
                                        {strengthLabel[strength]}
                                    </p>
                                </div>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm text-gray-900 uppercase tracking-widest mb-2">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <input
                                    type="password"
                                    value={confirm}
                                    onChange={(e) => setConfirm(e.target.value)}
                                    placeholder="Re-enter password"
                                    className={`w-full  border border-zinc-700 rounded-xl px-4 py-3 text-black text-xl placeholder-zinc-300
                  focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50 transition-all duration-200
                    ${confirm && password !== confirm
                                            ? "border-red-500/60 focus:border-red-500 focus:ring-1 focus:ring-red-500/30"
                                            : confirm && password === confirm
                                                ? "border-emerald-500/60 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30"
                                                : "border-zinc-700 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/50"
                                        }`}
                                />
                                {confirm && (
                                    <div className="absolute right-3 top-1/2 -translate-y-1/2">
                                        {password === confirm ? (
                                            <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        ) : (
                                            <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>


                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-2 bg-emerald-500 hover:bg-emerald-400 disabled:bg-emerald-500/40 disabled:cursor-not-allowed
                text-black font-bold py-3 rounded-xl transition-all duration-200 text-sm tracking-wider uppercase
                hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] active:scale-[0.98]"
                        >
                            {loading ? (
                                <span className="flex items-center justify-center gap-2">
                                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                    </svg>
                                    Creating account...
                                </span>
                            ) : "Create Account"}
                        </button>
                    </form>
                </div>

                <p className="text-center text-zinc-600 text-xl mt-6">
                    Already have an account?{" "}
                    <Link to="/login" className="text-emerald-800 hover:text-emerald-300 transition-colors font-medium">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
}