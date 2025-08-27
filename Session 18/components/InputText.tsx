import React, { useReducer } from "react";
import "../stype/InputText.css";

type Action = {
  type: "CHANGE_TEXT";
  payload: string;
};

const reducer = (state: string, action: Action): string => {
  switch (action.type) {
    case "CHANGE_TEXT":
      return action.payload;
    default:
      return state;
  }
};

const InputText: React.FC = () => {
  const [text, dispatch] = useReducer(reducer, "");

  return (
    <div className="input-text-container">
      <h1>{text || "Input change"}</h1>
      <input
        type="text"
        value={text}
        onChange={(e) =>
          dispatch({ type: "CHANGE_TEXT", payload: e.target.value })
        }
      />
    </div>
  );
};

export default InputText;
