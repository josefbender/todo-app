import { Box, Checkbox, Flex, Title } from "@mantine/core";
import { useState } from "react";
import { TodoInput } from "./TodoInput";
import { Todo } from "./types";
import { TodoCheckbox } from "./TodoCheckbox";

export const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([
    {
      text: "hello",
      checked: true,
    },
    {
      text: "hello",
      checked: true,
    },
  ]);
  const onTodoCheckChange = (
    index: number,
    checked: boolean
  ) => {
    setTodos(
      todos.map((todo, i) =>
        i === index ? { ...todo, checked } : todo
      )
    );
  };
  const onTodoAdded = (text: string) => {
    setTodos([
      ...todos,
      {
        text,
        checked: false,
      },
    ]);
  };
  const onTodoDeleted = (index: number) => {
    setTodos(todos.filter((_, i) => i !== index));
  };
  return (
    <Box p="sm">
      <Title>Todos</Title>
      <Flex gap="sm" direction="column" py="sm">
        {todos.map((todo, index) => (
          <TodoCheckbox
            onDeleted={() => onTodoDeleted(index)}
            key={index}
            todo={todo}
            onTodoCheckChange={(checked) =>
              onTodoCheckChange(index, checked)
            }
          />
        ))}
      </Flex>
      <TodoInput onSubmit={onTodoAdded} />
    </Box>
  );
};
