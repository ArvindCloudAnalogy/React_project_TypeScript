export interface Todo {
  _id: string;
  title: string;
  completed: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export type Filter = "ALL" | "ACTIVE" | "COMPLETED";