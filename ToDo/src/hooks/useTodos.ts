import { useState, useMemo, useEffect, useCallback } from "react";
import { FILTERS } from "../constants/Filter";
import { filterTodos } from "../utils/Helpers";
import type { Todo, Filter } from "../types";
import {
  fetchTodos,
  createTodo,
  updateTodo,
  removeTodo,
  completeTodo,
  pendingTodo,
} from "../api/todoApi";

interface UseTodosReturn {
  todos: Todo[];
  filter: Filter;
  loading: boolean;
  error: string | null;
  setFilter: (filter: Filter) => void;
  addTodo: (text: string) => Promise<void>;
  toggleTodo: (id: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  editTodo: (id: string, newText: string) => Promise<void>;
  filteredTodos: Todo[];
}

export default function useTodos(): UseTodosReturn {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<Filter>(FILTERS.ALL);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load todos from backend on mount and filter change
  const loadTodos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchTodos(filter);
      setTodos(data);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to fetch todos");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  const addTodo = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    try {
      const newTodo = await createTodo(trimmed);
      setTodos((prev) => [newTodo, ...prev]);
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to add todo");
    }
  };

  const toggleTodo = async (id: string) => {
    const todo = todos.find((t) => t._id === id);
    if (!todo) return;
    try {
      const updated = todo.completed
        ? await pendingTodo(id)
        : await completeTodo(id);
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to toggle todo");
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await removeTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to delete todo");
    }
  };

  const editTodo = async (id: string, newText: string) => {
    const trimmed = newText.trim();
    if (!trimmed) return;
    try {
      const updated = await updateTodo(id, trimmed);
      setTodos((prev) => prev.map((t) => (t._id === id ? updated : t)));
    } catch (err: any) {
      setError(err?.response?.data?.message || "Failed to edit todo");
    }
  };

  const filteredTodos = useMemo(() => {
    return filterTodos(todos, filter);
  }, [todos, filter]);

  return {
    todos,
    filter,
    loading,
    error,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    filteredTodos,
  };
}