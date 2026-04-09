import api from "./api";
import type { Todo } from "../types";

export const fetchTodos = async (filter?: string): Promise<Todo[]> => {
  const { data } = await api.get("/todos", {
    params: filter && filter !== "ALL" ? { filter: filter.toLowerCase() } : {},
  });
  return data.todos;
};

export const createTodo = async (title: string): Promise<Todo> => {
  const { data } = await api.post("/todos", { title });
  return data.todo;
};

export const updateTodo = async (id: string, title: string): Promise<Todo> => {
  const { data } = await api.put(`/todos/${id}`, { title });
  return data.todo;
};

export const removeTodo = async (id: string): Promise<void> => {
  await api.delete(`/todos/${id}`);
};

export const completeTodo = async (id: string): Promise<Todo> => {
  const { data } = await api.patch(`/todos/${id}/complete`);
  return data.todo;
};

export const pendingTodo = async (id: string): Promise<Todo> => {
  const { data } = await api.patch(`/todos/${id}/pending`);




  
  return data.todo;
};