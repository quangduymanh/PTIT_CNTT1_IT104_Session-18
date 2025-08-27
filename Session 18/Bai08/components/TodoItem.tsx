interface Props {
  text: string;
  onRemove: () => void;
}

export default function TodoItem({ text, onRemove }: Props) {
  return (
    <li className="todo-item">
      <span>{text}</span>
      <button onClick={onRemove}>X</button>
    </li>
  );
}
