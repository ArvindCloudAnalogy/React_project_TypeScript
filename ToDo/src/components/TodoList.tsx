import TodoItem from "./TodoItem";
import type { Todo } from "../types";

interface Props {
  todos: Todo[];
  loading: boolean;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  editTodo: (id: string, text: string) => Promise<void>;
}

export default function TodoList({ todos, loading, toggleTodo, deleteTodo, editTodo }: Props) {
  if (loading) {
    return (
      <div className="space-y-2">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-14 bg-blue-100 rounded-xl border border-zinc-700/40 animate-pulse" />
        ))}
      </div>
    );
  }

  if (!todos.length) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-3">
        <div className="w-12 h-12 rounded-2xl bg-blue-100 border border-zinc-700 flex items-center justify-center">
          <span className="text-2xl">◈</span>
        </div>
        <p className="text-zinc-600 text-sm font-mono tracking-wide">No tasks here</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
          editTodo={editTodo}
        />
      ))}
    </div>
  );
}