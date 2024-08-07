import { Box, Checkbox, Flex, Title } from "@mantine/core";
import { useState } from "react";
import { TodoInput } from "./TodoInput";

type Todo = {
  text: string;
  checked: boolean;
};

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
  return (
    <Box p="sm">
      <Title>Todos</Title>
      <Flex gap="sm" direction="column" py="sm">
        {todos.map((todo, index) => (
          <Checkbox
            key={index}
            label={todo.text}
            checked={todo.checked}
            onChange={(e) =>
              onTodoCheckChange(index, e.currentTarget.checked)
            }
          />
        ))}
      </Flex>
      <TodoInput onSubmit={onTodoAdded} />
    </Box>
  );
};
