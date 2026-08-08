import React, { useState } from "react";
import myContext from "./myContext";

function MoneyState(props) {
  const money = 1000;
  const name = "Shivansh";
  const [count, setCount] = useState(0);
  return (
    <div>
      <myContext.Provider value={{ money, name, count, setCount }}>
        {props.children}
      </myContext.Provider>
    </div>
  );
}

export default MoneyState;
