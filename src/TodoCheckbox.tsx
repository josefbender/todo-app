import { ActionIcon, Checkbox, Flex } from "@mantine/core";
import { Todo } from "./types";
import { IconTrash } from "@tabler/icons-react";
import { useHover } from "@mantine/hooks";

type TodoCheckboxProps = {
  todo: Todo;
  onTodoCheckChange: (checked: boolean) => void;
  onDeleted: () => void;
};

export const TodoCheckbox = ({
  todo,
  onTodoCheckChange,
  onDeleted,
}: TodoCheckboxProps) => {
  const { ref, hovered } = useHover();
  return (
    <Flex ref={ref} align={"center"} justify={"space-between"}>
      <Checkbox
        label={todo.text}
        checked={todo.checked}
        onChange={(e) =>
          onTodoCheckChange(e.currentTarget.checked)
        }
      />
      <ActionIcon
        style={{ opacity: hovered ? 1 : 0 }}
        color="red"
        variant="light"
        onClick={onDeleted}
      >
        <IconTrash size={16} />
      </ActionIcon>
    </Flex>
  );
};
