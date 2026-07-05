import React from "react";

const Count = () => {
  const [count, setCount] = React.useState(0);
  const increaseCount = () => {
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
    setCount((count) => count + 1);
  };
  return (
    <section>
      <h1>Count: {count}</h1>
      <button onClick={increaseCount}>Increase</button>
    </section>
  );
};

export default Count;
