import React, { useState } from "react";
import "./Calculator.css";

const buttons = [
  "7", "8", "9", "+",
  "4", "5", "6", "-",
  "1", "2", "3", "*",
  "C", "0", "=", "/"
];

const Calculator = () => {
  const [value, setValue] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (btn) => {
    if (btn === "C") {
      setValue("");
      setResult("");
    } else if (btn === "=") {
      try {
       const evalResult =  eval(value);
       setResult(evalResult.toString());
      } catch {
        // setValue("Error");
        setResult("Error")
      }
    } else {
      setValue(value + btn);
    }
  };

  return (
    <div className="container">
      <h1>React Calculator</h1>

      <input
        className="display"
        type="text"
        value={value}
        readOnly
      />

      <div className="result">
        {result}
      </div>

      <div className="grid">
        {buttons.map((btn, index) => (
          <button
            key={index}
            onClick={() => handleClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
