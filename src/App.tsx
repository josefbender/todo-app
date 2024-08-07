import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";
import { TodoList } from "./TodoList";
import { DarkModeButton } from "./DarkModeButton";

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <DarkModeButton />
      <TodoList />
    </MantineProvider>
  );
}
