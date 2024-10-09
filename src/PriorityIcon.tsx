import { ActionIcon, Tooltip } from "@mantine/core";
import { TodoPriority } from "./types";
import { IconFlag, IconFlagFilled } from "@tabler/icons-react";

type PriorityIconProps = {
  priority: TodoPriority;
  onClick: () => void;
};

const mapPriorityToColor = (priority: TodoPriority) => {
  switch (priority) {
    case "low":
      return "gray";
    case "medium":
      return "blue";
    case "high":
      return "red";
  }
};
export const PriorityIcon = ({
  onClick,
  priority,
}: PriorityIconProps) => {
  return (
    <Tooltip
      color={mapPriorityToColor(priority)}
      label={priority + " priority"}
      position="bottom-start"
    >
      <ActionIcon
        color={mapPriorityToColor(priority)}
        variant="light"
        size={"xs"}
        onClick={onClick}
      >
        <IconFlagFilled size={12} />
      </ActionIcon>
    </Tooltip>
  );
};
