import { useState } from "react";

interface Props {
  addTodo: (text: string) => Promise<void>;
  loading?: boolean;
}

export default function TodoInput({ addTodo, loading }: Props) {
  const [text, setText] = useState<string>("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim() || submitting) return;
    setSubmitting(true);
    try {
      await addTodo(text);
      setText("");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <div className="relative flex-1 font-serif">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500 text-xl select-none">+</span>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={loading || submitting}
          className="w-full  border border-zinc-700 rounded-xl pl-8 pr-4 py-2 text-black text-xl
            placeholder-zinc-400 font-serif focus:outline-none focus:border-emerald-500
            focus:ring-1 focus:ring-emerald-500/40 transition-all duration-150
            disabled:opacity-50 disabled:cursor-not-allowed"
          placeholder="Write here Whats is more important?"
        />
      </div>
      <button
        type="submit"
        disabled={!text.trim() || submitting || loading}
        className="bg-emerald-500 hover:bg-emerald-400 disabled:bg-zinc-300 disabled:text-black
          disabled:cursor-not-allowed text-black font-bold px-5 py-3 rounded-xl disabled:pointer-events-none
          transition-all  text-sm font-mono tracking-wider uppercase duration-150
          hover:shadow-[0_0_16px_rgba(16,185,129,0.4)] active:scale-[0.97]"
      >
        {submitting ? (
          <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
        ) : "Add"}
      </button>
    </form>
  );
}