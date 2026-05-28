import React, { useState } from "react";

export const CounterApp = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <>
      <h3>Just Counting</h3>

      <button onClick={increment}>+</button>

      <span> {count} </span>

      <button onClick={decrement}>-</button>
    </>
  );
};