import { useContext } from "react";
import myContext from "../context/myContext";

function People() {
  // const data = useContext(myContext)

  const { money, name, count, setCount } = useContext(myContext);
  return (
    <div>
      {/* <h1>People Component</h1>
      <h2>Government given= {money}</h2> */}

      <h1>Peopple Component</h1>
      <h2>Central Government given money: {money}</h2>
      <h2>Name of receiver: {name}</h2>
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>
      <button onClick={() => setCount(count - 1)}> Decrese</button>
    </div>
  );
}

export default People;
