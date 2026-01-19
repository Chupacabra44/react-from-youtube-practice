import { useState } from "react";

const MyComponent = () => {
  const [cars, setCars] = useState([]);
  const [carYear, setCarYear] = useState(new Date().getFullYear());
  const [carMake, setCarMake] = useState("");
  const [carModel, setCarModel] = useState("");

  const handleAddCar = () => {
    const newCar = { year: carYear, make: carMake, model: carModel };
    setCars((c) => [...c, newCar]);
    setCarYear(new Date().getFullYear());
    setCarMake("");
    setCarModel("");
  };

  const handleRemoveCar = (index) => {
    // setCars(cars.filter((_, i) => i !== index));
    // setCars((c) => c.filter((element, i) => i !== index));
    setCars((c) => c.filter((_, i) => i !== index));
  };

  const handleYearChange = (event) => {
    setCarYear(event.target.value);
  };

  const handleMakeChange = (event) => {
    setCarMake(event.target.value);
  };

  const handleModelChange = (event) => {
    setCarModel(event.target.value);
  };

  return (
    <div>
      <h2>List of Car Objects</h2>
      <ul>
        {cars.map((car, index) => (
          <li onClick={() => handleRemoveCar(index)} key={index}>
            {car.year} {car.make} {car.model}
          </li>
        ))}
      </ul>
      <input onChange={handleYearChange} type="number" value={carYear} /> <br />
      <input
        onChange={handleMakeChange}
        type="text"
        value={carMake}
        placeholder="Enter car make"
      />{" "}
      <br />
      <input
        onChange={handleModelChange}
        type="text"
        value={carModel}
        placeholder="Enter car model"
      />{" "}
      <br />
      <button onClick={handleAddCar}>Add Car</button>
    </div>
  );
};

export default MyComponent;
