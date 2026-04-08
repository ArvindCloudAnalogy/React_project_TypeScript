import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import useTodos from "../hooks/useTodos";
import Filter from "../components/Filter";
import TodoInput from "../components/TodoInput";
import TodoList from "../components/TodoList";

export default function TodoPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const {
    todos,
    filter,
    loading,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    filteredTodos,
  } = useTodos();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const counts = {
    all: todos.length,
    active: todos.filter((t) => !t.completed).length,
    completed: todos.filter((t) => t.completed).length,
  };

  return (
    <div className="min-h-screen bg-blue-50 font-serif relative overflow-hidden">

      <div className="relative z-10 max-w-xl mx-auto px-4 py-8">

        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.8)]" />
              <span className="text-black text-sm uppercase tracking-[0.2em]">Task Manager</span>
            </div>
            <h1 className="text-2xl font-bold text-black tracking-tight">
              Hey, <span className="text-emerald-700">{user?.name?.split(" ")[0]}</span>
            </h1>
            <p className="text-zinc-900 text-sm mt-1">
              {counts.active === 0
                ? "Keep Doing"
                : `${counts.active} task${counts.active !== 1 ? "s" : ""} remaining`}
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs text-black hover:text-red-400
              border border-zinc-800 hover:border-red-500/40 px-3 py-2 rounded-xl
              transition-all  uppercase tracking-wider"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>



        <div className="mb-4">
          <TodoInput addTodo={addTodo} loading={loading} />
        </div>


        <div className="mb-4">
          <Filter filter={filter} setFilter={setFilter} counts={counts} />
        </div>


        {counts.all > 0 && (
          <div className="mb-5">
            <div className="flex justify-between text-xl text-zinc-800 mb-1.5">
              <span>Progress</span>
              <span>{Math.round((counts.completed / counts.all) * 100)}%</span>
            </div>
            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500
                  shadow-[0_0_8px_rgba(16,185,129,0.6)]"
                style={{ width: `${(counts.completed / counts.all) * 100}%` }}
              />
            </div>
          </div>
        )}


        <div className="border-t border-zinc-800/60 mb-4" />

        <TodoList
          todos={filteredTodos}
          loading={loading}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />

        {counts.all > 0 && (
          <p className="text-center text-zinc-700 text-xs mt-6 tracking-widest uppercase">
            {counts.completed} / {counts.all} completed
          </p>
        )}
      </div>
    </div>
  );
}