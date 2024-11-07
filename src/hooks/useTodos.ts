import { useState } from "react";
import { Todo, TodoPriority } from "../types";
import { arrayMove,  } from "@dnd-kit/sortable";
export const useTodos = () => {
    const [todos, setTodos] = useState<Todo[]>([
      {
        id: crypto.randomUUID(),
        text: "Redesign Website",
        checked: true,
        priority: "low",
        tags: ["one", "two"],
      },
      {
        id: crypto.randomUUID(),
        text: "Do Laundry",
        checked: false,
        priority: "low",
        tags: ["three"],
      },
    ]);
    const onTodoTagsChange = (id: string, tags: string[]) => {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, tags } : todo
        )
      );
    };
    const onTodoCheckChange = (
      id: string,
      checked: boolean
    ) => {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, checked } : todo
        )
      );
    };
    const onTodoTextChange = (id: string, text: string) => {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, text } : todo
        )
      );
    };
    const onTodoPriorityChange = (
      id: string,
      priority: TodoPriority
    ) => {
      setTodos(
        todos.map((todo) =>
          todo.id === id ? { ...todo, priority } : todo
        )
      );
    };
    const onTodoAdded = (text: string) => {
      setTodos([
        ...todos,
        {
          id: crypto.randomUUID(),
          text,
          checked: false,
          priority: "low",
          tags: [],
        },
      ]);
    };
    const onTodoDeleted = (id: string) => {
      setTodos(todos.filter((todo) => todo.id !== id));
    };
  const onTodoDragged = (fromId: string, toId: string) => {
    setTodos((items) => {
      const oldIndex = items.findIndex(
        (todo) => todo.id === fromId
      );
      const newIndex = items.findIndex(
        (todo) => todo.id === toId
      );

      return arrayMove(items, oldIndex, newIndex);
    });
  };

    return {
      todos,
      onTodoAdded,
      onTodoCheckChange,
      onTodoDeleted,
      onTodoPriorityChange,
      onTodoTextChange,
      onTodoTagsChange,
      onTodoDragged,
    };
}