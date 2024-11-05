import { Box, Flex, Title } from "@mantine/core";
import { useState } from "react";
import { TodoInput } from "./TodoInput";
import { priorities, Todo, TodoPriority } from "./types";
import { TodoCheckbox } from "./TodoCheckbox";
import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { arrayMove, SortableContext } from "@dnd-kit/sortable";

export const TodoList = () => {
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
  const onTodoCheckChange = (id: string, checked: boolean) => {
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
  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setTodos((items) => {
        const oldIndex = items.findIndex(
          (todo) => todo.id === active.id
        );
        const newIndex = items.findIndex(
          (todo) => todo.id === over?.id
        );

        return arrayMove(items, oldIndex, newIndex);
      });
    }
  };
  const allTags = todos.flatMap((todo) => todo.tags);
  return (
    <Box p="xl">
      <Title>Todos</Title>
      <Flex gap="sm" direction="column" py="sm">
        <DndContext onDragEnd={onDragEnd}>
          <SortableContext items={todos}>
            {todos.map((todo) => (
              <TodoCheckbox
                allTags={allTags}
                onDeleted={() => onTodoDeleted(todo.id)}
                key={todo.id}
                todo={todo}
                onTodoCheckChange={(checked) =>
                  onTodoCheckChange(todo.id, checked)
                }
                onTodoTextChange={(text) =>
                  onTodoTextChange(todo.id, text)
                }
                onTodoPriorityChange={(priority) =>
                  onTodoPriorityChange(todo.id, priority)
                }
                onTodoTagsChange={(tags) =>
                  onTodoTagsChange(todo.id, tags)
                }
              />
            ))}
          </SortableContext>
        </DndContext>
      </Flex>
      <TodoInput onSubmit={onTodoAdded} />
    </Box>
  );
};
