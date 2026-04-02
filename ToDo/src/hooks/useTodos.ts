import { useState, useMemo, useEffect } from "react";
import { FILTERS } from "../constants/Filter";
import { filterTodos } from "../utils/Helpers";
import type { Todo, Filter } from "../types";

interface UseTodosReturn {
  todos: Todo[];
  filter: Filter;
  setFilter: (filter: Filter) => void;
  addTodo: (text: string) => void;
  toggleTodo: (id: number) => void;
  deleteTodo: (id: number) => void;
  editTodo: (id: number, newText: string) => void;
  filteredTodos: Todo[];
}

export default function useTodos(): UseTodosReturn {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("todos");
    return saved ? (JSON.parse(saved) as Todo[]) : [];
  });

  const [filter, setFilter] = useState<Filter>(FILTERS.ALL);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    setTodos((currentTodos) => [
      ...currentTodos,
      { id: Date.now(), text: text.trim(), completed: false }
    ]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? { ...todo, completed: !todo.completed }
          : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: number, newText: string) => {
    const trimmedText = newText.trim();
    if (!trimmedText) return;

    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, text: trimmedText } : todo
      )
    );
  };

  const filteredTodos = useMemo(() => {
    return filterTodos(todos, filter);
  }, [todos, filter]);

  return {
    todos,
    filter,
    setFilter,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    filteredTodos,
  };
}