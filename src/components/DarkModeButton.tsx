import {
  ActionIcon,
  useMantineColorScheme,
} from "@mantine/core";
import {
  IconContrast,
  IconMoon,
  IconSun,
} from "@tabler/icons-react";

type DarkModeButtonProps = {};

export const DarkModeButton = ({}: DarkModeButtonProps) => {
  const { colorScheme, setColorScheme } =
    useMantineColorScheme();
  const toggleColorScheme = () => {
    const nextColorScheme =
      colorScheme === "light"
        ? "dark"
        : colorScheme === "dark"
        ? "auto"
        : "light";
    setColorScheme(nextColorScheme);
  };
  return (
    <ActionIcon
      style={{
        position: "absolute",
        top: 8,
        right: 8,
      }}
      onClick={toggleColorScheme}
    >
      {colorScheme === "light" && <IconMoon size={16} />}
      {colorScheme === "dark" && <IconContrast size={16} />}
      {colorScheme === "auto" && <IconSun size={16} />}
    </ActionIcon>
  );
};
