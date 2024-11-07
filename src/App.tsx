import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { DarkModeButton } from "./components/DarkModeButton";
import { TodoList } from "./components/TodoList";
import { theme } from "./theme";

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <DarkModeButton />
      <TodoList />
    </MantineProvider>
  );
}
