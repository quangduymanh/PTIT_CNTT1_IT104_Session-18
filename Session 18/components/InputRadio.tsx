import React, { useReducer } from "react";
import "../stype/InputRadio.css";

type Action = {
  type: "CHANGE_GENDER";
  payload: string;
};

const reducer = (state: string, action: Action): string => {
  switch (action.type) {
    case "CHANGE_GENDER":
      return action.payload;
    default:
      return state;
  }
};

const InputRadio: React.FC = () => {
  const [gender, dispatch] = useReducer(reducer, "Nam"); // mặc định Nam

  return (
    <div className="radio-container">
      <label>
        <input
          type="radio"
          name="gender"
          value="Nam"
          checked={gender === "Nam"}
          onChange={(e) =>
            dispatch({ type: "CHANGE_GENDER", payload: e.target.value })
          }
        />
        Nam
      </label>

      <label>
        <input
          type="radio"
          name="gender"
          value="Nữ"
          checked={gender === "Nữ"}
          onChange={(e) =>
            dispatch({ type: "CHANGE_GENDER", payload: e.target.value })
          }
        />
        Nữ
      </label>

      <label>
        <input
          type="radio"
          name="gender"
          value="Khác"
          checked={gender === "Khác"}
          onChange={(e) =>
            dispatch({ type: "CHANGE_GENDER", payload: e.target.value })
          }
        />
        Khác
      </label>

      <p className="selected">Selected gender: {gender}</p>
    </div>
  );
};

export default InputRadio;
