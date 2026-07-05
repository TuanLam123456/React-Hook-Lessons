import React from "react";

const Car = () => {
  // Brand section
  const [car,setCar] = React.useState({
    brand: "Ferrari",
    model: "Roma",
    year: "2023",
    color: "red",
  })
  const changeColor = () => {
    setCar((prev) => {
        return {...prev, color: "blue"}
    })
  }
  return (
    <section>
      <h1>My {car.brand}</h1>
      <p>
        It is a {car.color} {car.model} from {car.year}
      </p>
      <button onClick={changeColor}>Blue</button>
    </section>
  );
};

export default Car;
