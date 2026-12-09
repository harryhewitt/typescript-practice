interface Todo {
  id: number;
  title: string;
  done: boolean;
}
type TodoPreview = Pick<Todo, "id" | "title">;
type PartialTodo = Partial<Todo>;
const preview: TodoPreview = { id: 1, title: "Learn TS" };
console.log(preview);
