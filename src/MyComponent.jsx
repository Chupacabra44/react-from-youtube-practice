import { useState } from "react";

const MyComponent = () => {
  const [car, setCar] = useState({
    year: 2024,
    make: "Ford",
    model: "Mustang",
  });

  const handleYearChange = (event) => {
    setCar((car) => ({ ...car, year: event.target.value }));
  };

  const handleMakeChange = (event) => {
    setCar((car) => ({ ...car, make: event.target.value }));
  };

  const handleModelChange = (event) => {
    setCar((car) => ({ ...car, model: event.target.value }));
  };

  return (
    <div>
      <p>
        Your favorite car is: {car.year} {car.make} {car.model}
      </p>
      <input onChange={handleYearChange} type="number" value={car.year} />
      <br />
      <input onChange={handleMakeChange} type="text" value={car.make} />
      <br />
      <input onChange={handleModelChange} type="text" value={car.model} />
      <br />
    </div>
  );
};

export default MyComponent;
