import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { weightUnits } from "../data/weightUnits";
import { convertWeight } from "../utils/weightConverter";

function WeightConverter() {
  const navigate = useNavigate();

  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("Kilogram");
  const [toUnit, setToUnit] = useState("Gram");

  const result = convertWeight(value, fromUnit, toUnit);

  return (
    <div className="app">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <h1>⚖️ Weight Converter</h1>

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
          {weightUnits.map((unit) => (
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
          {weightUnits.map((unit) => (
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

export default WeightConverter;