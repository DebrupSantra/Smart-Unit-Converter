import { convertLength } from "../utils/lengthConverter";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { lengthUnits } from "../data/lengthUnits";

function LengthConverter() {
  const navigate = useNavigate();

  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("Meter");
  const [toUnit, setToUnit] = useState("Kilometer");

  const result = convertLength(value, fromUnit, toUnit);

  return (
    <div className="app">

      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <h1>📏 Length Converter</h1>

      <div className="input-group">
        <label>Enter Value</label>

        <input
          type="number"
          value={value}
          placeholder="Enter value"
          onChange={(e) => setValue(e.target.value)}
        />
      </div>

      <div className="input-group">
        <label>From</label>

        <select
          value={fromUnit}
          onChange={(e) => setFromUnit(e.target.value)}
        >
          {lengthUnits.map((unit) => (
            <option key={unit}>{unit}</option>
          ))}
        </select>
      </div>

      <div className="input-group">
        <label>To</label>

        <select
          value={toUnit}
          onChange={(e) => setToUnit(e.target.value)}
        >
          {lengthUnits.map((unit) => (
            <option key={unit}>{unit}</option>
          ))}
        </select>
      </div>

      <div className="result-card">
        <h3>Result</h3>

        <p>
  {result === ""
    ? "Enter a value"
    : `${Number(result.toFixed(6))} ${toUnit}`}
    </p>
      </div>

    </div>
  );
}

export default LengthConverter;