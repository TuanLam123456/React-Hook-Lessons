import React from "react";

const Color = () => {
  // Color section
  const [color, setColor] = React.useState("Red");
  const changeColor = () => {
    setColor("Blue");
  };
  return (
    <section>
      <h1>My favourite color is {color}!</h1>
      <button onClick={changeColor}>Blue</button>
    </section>
  );
};

export default Color;
