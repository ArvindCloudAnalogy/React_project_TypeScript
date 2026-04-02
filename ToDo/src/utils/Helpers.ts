import { FILTERS } from "../constants/Filter";
import type { Todo, Filter } from "../types";

export function filterTodos(todos: Todo[], filter: Filter): Todo[] {
  switch (filter) {
    case FILTERS.ACTIVE:
      return todos.filter((t) => !t.completed);
    case FILTERS.COMPLETED:
      return todos.filter((t) => t.completed);
    default:
      return todos;
  }
}