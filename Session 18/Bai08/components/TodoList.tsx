import TodoItem from "./TodoItem";

interface Props {
  todos: string[];
  onRemove: (index: number) => void;
}

export default function TodoList({ todos, onRemove }: Props) {
  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem
          key={index}
          text={todo}
          onRemove={() => onRemove(index)}
        />
      ))}
    </ul>
  );
}
