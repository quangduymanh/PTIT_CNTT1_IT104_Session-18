import React, { useReducer } from "react";

type State = { count: number };
type Action = { type: "INCREASE" };

const initialState: State = { count: 0 };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "INCREASE":
      return { count: state.count + 1 };
    default:
      return state;
  }
}

const Increase: React.FC = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h1>{state.count}</h1>
      <button onClick={() => dispatch({ type: "INCREASE" })}>Increase</button>
    </div>
  );
};

export default Increase;
