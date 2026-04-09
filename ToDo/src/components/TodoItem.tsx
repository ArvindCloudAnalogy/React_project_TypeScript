import { useState } from "react";
import type { Todo } from "../types";

interface Props {
  todo: Todo;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  editTodo: (id: string, text: string) => Promise<void>;
}

export default function TodoItem({ todo, toggleTodo, deleteTodo, editTodo }: Props) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.title);
  const [busy, setBusy] = useState(false);

  const run = async (fn: () => Promise<void>) => {
    setBusy(true);
    try { await fn(); } finally { setBusy(false); }
  };

  const handleEditSave = () => {
    const trimmed = editedText.trim();
    if (!trimmed) return;
    run(async () => {
      await editTodo(todo._id, trimmed);
      setIsEditing(false);
    });
  };

  const handleEditCancel = () => {
    setEditedText(todo.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleEditSave();
    if (e.key === "Escape") handleEditCancel();
  };

  return (
    <div className={`group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200
      ${todo.completed
        ? "bg-blue-100 border-zinc-800/60 text-black"
        : "bg-blue-100 border-zinc-700/60 hover:border-zinc-600 text-black"
      } ${busy ? "opacity-60 pointer-events-none" : ""}`}
    >
  
      <button
        onClick={() => run(() => toggleTodo(todo._id))}
        className={`shrink-0 w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all duration-200
          ${todo.completed
            ? "bg-emerald-500 border-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.4)]"
            : "border-zinc-600 hover:border-emerald-500"
          }`}
      >
        {todo.completed && (
          <svg className="w-3 h-3 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

   
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="w-full bg-blue-100 border border-emerald-500/50 rounded-lg px-3 py-1.5 text-black text-sm
              font-mono focus:outline-none focus:ring-1 focus:ring-emerald-500/40"
          />
        ) : (
          <span className={`text-xl font-serif block truncate transition-all duration-200
            ${todo.completed ? "line-through text-black" : "text-zinc-700"}`}>
            {todo.title}
          </span>
        )}
      </div>

   
      <div className={`flex items-center gap-2 transition-opacity duration-150
        ${isEditing ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
        {isEditing ? (
          <>
            <button
              onClick={handleEditSave}
              className="text-xs text-emerald-400 hover:text-emerald-300 font-mono font-bold
                px-2 py-1 rounded-lg border border-emerald-500/30 hover:border-emerald-500/60 transition-all"
            >
              Save
            </button>
            <button
              onClick={handleEditCancel}
              className="text-xs text-zinc-500 hover:text-zinc-300 font-mono
                px-2 py-1 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-all"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => { setEditedText(todo.title); setIsEditing(true); }}
              className="text-zinc-900 hover:text-emerald-400 transition-colors p-1.5 rounded-lg hover:bg-zinc-800"
              title="Edit"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={() => run(() => deleteTodo(todo._id))}
              className="text-zinc-900 hover:text-red-400 transition-colors p-1.5 rounded-lg hover:bg-zinc-800"
              title="Delete"
            >
              <svg className="w-4.5 h-4.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  );
}