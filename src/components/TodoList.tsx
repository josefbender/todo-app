import { DndContext, DragEndEvent } from "@dnd-kit/core";
import { SortableContext } from "@dnd-kit/sortable";
import { Box, Flex, Title } from "@mantine/core";
import { useTodos } from "../hooks/useTodos";
import { TodoCheckbox } from "./TodoCheckbox";
import { TodoInput } from "./TodoInput";

export const TodoList = () => {
  const {
    todos,
    onTodoAdded,
    onTodoCheckChange,
    onTodoDeleted,
    onTodoPriorityChange,
    onTodoTextChange,
    onTodoTagsChange,
    onTodoDragged,
  } = useTodos();

  const onDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!!over && active.id !== over?.id) {
      onTodoDragged(active.id + "", over.id + "");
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
