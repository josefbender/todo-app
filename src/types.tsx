export type Todo = {
  id: string;
  text: string;
  checked: boolean;
  priority: TodoPriority;
  tags: string[];
};

export const priorities = ["low", "medium", "high"] as const;
export type TodoPriority = "low" | "medium" | "high";
