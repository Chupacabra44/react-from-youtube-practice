import { useState, useEffect, useRef } from "react";

const MyComponent = () => {
  // let [number, setNumber] = useState(0);

  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const inputRef3 = useRef(null);

  useEffect(() => {
    console.log("COMPONENT RENDERS");
  });

  const handleClick1 = () => {
    // setNumber((n) => n + 1);
    inputRef1.current.focus();
    inputRef1.current.style.backgroundColor = "yellow";
  };
  const handleClick2 = () => {
    // setNumber((n) => n + 1);
    inputRef2.current.focus();
    inputRef2.current.style.backgroundColor = "yellow";
  };
  const handleClick3 = () => {
    // setNumber((n) => n + 1);
    inputRef3.current.focus();
    inputRef3.current.style.backgroundColor = "yellow";
  };

  return (
    <div>
      <button onClick={handleClick1}>Click me 1</button>
      <input ref={inputRef1} />

      <button onClick={handleClick2}>Click me 2</button>
      <input ref={inputRef2} />

      <button onClick={handleClick3}>Click me 3</button>
      <input ref={inputRef3} />
    </div>
  );
};

export default MyComponent;
