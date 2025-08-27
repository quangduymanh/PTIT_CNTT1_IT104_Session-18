import { useReducer } from "react";
import TodoInput from "./TodoInput";
import TodoList from "./TodoList";

type State = {
  todos: string[];
};

type Action =
  | { type: "ADD"; payload: string }
  | { type: "REMOVE"; payload: number };

const initialState: State = {
  todos: []
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD":
      if (action.payload.trim() === "") return state;
      return { ...state, todos: [...state.todos, action.payload] };
    case "REMOVE":
      return {
        ...state,
        todos: state.todos.filter((_, i) => i !== action.payload)
      };
    default:
      return state;
  }
}

export default function TodoApp() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const addTodo = (text: string) => {
    dispatch({ type: "ADD", payload: text });
  };

  const removeTodo = (index: number) => {
    const confirmDelete = window.confirm("Bạn có chắc chắn muốn xóa công việc này?");
    if (confirmDelete) {
      dispatch({ type: "REMOVE", payload: index });
    }
  };

  return (
    <div>
      <TodoInput onAdd={addTodo} />
      <TodoList todos={state.todos} onRemove={removeTodo} />
    </div>
  );
}
