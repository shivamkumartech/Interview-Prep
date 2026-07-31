// useMemo and useRef Hook

import { useMemo, useRef, useState } from "react";

export default function App() {
  const [counter, setCounter] = useState(0);

  const [counter2, setCounter2] = useState(0);

  const [counter3, setCounter3] = useState(0);

  // useRef start
  const timerRef = useRef(null);

  const start = () => {
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      setCounter3((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  // useMemo start
  const squaredValue = () => {
    console.log("expensive calculation");
    return counter * counter;
  };

  const memoizedSquaredValue = useMemo(squaredValue, [counter]);

  return (
    <>
      {/* normal counter */}
      <div>
        <h2>counter: {counter}</h2>
        <h3>squared counter: {memoizedSquaredValue}</h3>
        <button onClick={() => setCounter(counter + 1)}>increase</button>
      </div>

      {/* counter for useMemo */}
      <div>
        <h2>counter2: {counter2}</h2>
        <button onClick={() => setCounter2(counter2 + 10)}>increase</button>
      </div>

      {/* counter for useRef */}
      <div>
        <h2>counter3: {counter3}</h2>
        <button onClick={start}>start</button>
        <button onClick={stop}>stop</button>
      </div>

    </>
  );
}
