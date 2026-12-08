import { createStore } from "zustand";
import { Todo } from "./types";

export interface TodoState {
  todos: Todo[];
  focusedId: string | null;
  deferredIds: string[];
}

export interface TodoActions {
  setTodos: (todos: Todo[]) => void;
  addTodoToStore: (todo: Todo) => void;
  updateTodoInStore: (id: string, data: Partial<Todo>) => void;
  removeTodoFromStore: (id: string) => void;
  promoteToFocus: (id: string) => void;
  deferTodo: (id: string) => void;
}

export type TodoStore = TodoState & TodoActions;

export const createTodoStore = (initialState: Partial<TodoState> = {}) => {
  return createStore<TodoStore>((set) => ({
    todos: [],
    focusedId: null,
    deferredIds: [],
    ...initialState,

    setTodos: (todos) => set({ todos }),
    addTodoToStore: (todo) =>
      set((state) => ({
        todos: [todo, ...state.todos],
      })),
    updateTodoInStore: (id, data) =>
      set((state) => ({
        todos: state.todos.map((t) => (t.id === id ? { ...t, ...data } : t)),
        focusedId:
          state.focusedId === id && (data.isCompleted || data.isArchived)
            ? null
            : state.focusedId,
      })),
    removeTodoFromStore: (id) =>
      set((state) => ({
        todos: state.todos.filter((t) => t.id !== id),
        focusedId: state.focusedId === id ? null : state.focusedId,
        deferredIds: state.deferredIds.filter((deferredId) => deferredId !== id),
      })),
    promoteToFocus: (id) =>
      set((state) => ({
        focusedId: id,
        deferredIds: state.deferredIds.filter((deferredId) => deferredId !== id),
      })),
    deferTodo: (id) =>
      set((state) => ({
        focusedId: state.focusedId === id ? null : state.focusedId,
        deferredIds: [
          ...state.deferredIds.filter((deferredId) => deferredId !== id),
          id,
        ],
      })),
  }));
};
