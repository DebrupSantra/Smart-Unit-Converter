import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { temperatureUnits } from "../data/temperatureUnits";
import { convertTemperature } from "../utils/temperatureConverter";

function TemperatureConverter() {
  const navigate = useNavigate();

  const [value, setValue] = useState("");
  const [fromUnit, setFromUnit] = useState("Celsius");
  const [toUnit, setToUnit] = useState("Fahrenheit");

  const result = convertTemperature(value, fromUnit, toUnit);

  return (
    <div className="app">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <h1>🌡️ Temperature Converter</h1>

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
          {temperatureUnits.map((unit) => (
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
          {temperatureUnits.map((unit) => (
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

export default TemperatureConverter;