import {
  ActionIcon,
  Box,
  Checkbox,
  CheckboxIndicator,
  Flex,
  TextInput,
} from "@mantine/core";
import { Todo, TodoPriority } from "./types";
import {
  IconGripVertical,
  IconTrash,
} from "@tabler/icons-react";
import { useHover } from "@mantine/hooks";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { PriorityIcon } from "./PriorityIcon";

type TodoCheckboxProps = {
  todo: Todo;
  onTodoCheckChange: (checked: boolean) => void;
  onTodoTextChange: (text: string) => void;
  onTodoPriorityChange: (priority: TodoPriority) => void;
  onDeleted: () => void;
};

export const TodoCheckbox = ({
  todo,
  onTodoCheckChange,
  onTodoTextChange,
  onTodoPriorityChange,
  onDeleted,
}: TodoCheckboxProps) => {
  const { ref, hovered } = useHover();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: todo.id });
  return (
    <div
      ref={setNodeRef}
      style={{
        transition,
        transform: CSS.Transform.toString(transform),
      }}
      {...attributes}
    >
      <Flex
        ref={ref}
        align={"center"}
        justify={"space-between"}
      >
        <Flex gap="xs" align={"center"}>
          <IconGripVertical
            {...listeners}
            size={12}
            style={{
              marginLeft: -16,
              opacity: hovered ? 1 : 0,
            }}
          />
          <CheckboxIndicator
            checked={todo.checked}
            onClick={() => onTodoCheckChange(!todo.checked)}
          />
          <Box>
            <TextInput
              value={todo.text}
              style={
                todo.checked
                  ? {
                      textDecoration: "line-through",
                    }
                  : {}
              }
              variant="unstyled"
              onChange={(e) => onTodoTextChange(e.target.value)}
            />
            <PriorityIcon
              priority={todo.priority}
              onClick={() =>
                onTodoPriorityChange(
                  todo.priority === "low"
                    ? "medium"
                    : todo.priority === "medium"
                    ? "high"
                    : "low"
                )
              }
            />
          </Box>
        </Flex>
        <ActionIcon
          style={{ opacity: hovered ? 1 : 0 }}
          color="red"
          variant="light"
          onClick={onDeleted}
        >
          <IconTrash size={16} />
        </ActionIcon>
      </Flex>
    </div>
  );
};
