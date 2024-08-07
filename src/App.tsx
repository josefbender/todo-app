import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";
import { TodoList } from "./TodoList";

export default function App() {
  return <MantineProvider theme={theme}><TodoList/></MantineProvider>;
}
