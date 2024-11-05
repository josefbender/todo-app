import {
  Autocomplete,
  Flex,
  Pill,
  useMantineColorScheme,
} from "@mantine/core";
import {
  KeyboardEventHandler,
  useEffect,
  useState,
} from "react";

type TodoTagsProps = {
  tags: string[];
  allTags: string[];
  onTagsChange: (tags: string[]) => void;
  editable: boolean;
};

export const TodoTags = ({
  tags,
  allTags,
  onTagsChange,
  editable,
}: TodoTagsProps) => {
  const [input, setInput] = useState("");
  const { colorScheme } = useMantineColorScheme();
  const onRemove = (index: number) => {
    onTagsChange(tags.filter((_, i) => i !== index));
  };
  const onOptionSubmit = (option: string) => {
    onTagsChange([...tags, option]);
  };
  useEffect(() => setInput(""), [tags]);
  const suggestions = (
    input === "" ? allTags : [...allTags, input]
  ).filter((tag) => !tags.includes(tag));
  return (
    <Flex gap={6} align={"center"} wrap={"wrap"}>
      {tags.map((tag, index) => (
        <Pill
          withRemoveButton={editable}
          onRemove={() => onRemove(index)}
          size="xs"
          bg={colorScheme === "dark" ? "#363638" : undefined}
          radius={"sm"}
          key={index}
        >
          #{tag}
        </Pill>
      ))}
      {editable && (
        <Autocomplete
          size="xs"
          display={"inline"}
          key={tags.join(",")}
          variant="unstyled"
          placeholder="Add tags..."
          data={suggestions}
          value={input}
          onChange={setInput}
          onOptionSubmit={onOptionSubmit}
          selectFirstOptionOnChange
        />
      )}
    </Flex>
  );
};
