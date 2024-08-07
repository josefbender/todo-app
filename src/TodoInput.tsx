import { TextInput } from "@mantine/core";
import { useState } from "react";

type TodoInputProps = {
  onSubmit: (text: string) => void;
};
export const TodoInput = ({ onSubmit }: TodoInputProps) => {
  const [input, setInput] = useState("");
  return (
    <TextInput
      description="Add a Todo"
      value={input}
      onChange={(e) => setInput(e.target.value)}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          onSubmit(input);
          setInput("");
        }
      }}
    ></TextInput>
  );
};
