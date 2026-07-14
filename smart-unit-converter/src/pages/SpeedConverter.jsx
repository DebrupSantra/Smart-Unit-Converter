import { useState } from "react";
import { useNavigate } from "react-router-dom";

const units = {
  "Millimeters/second (mm/s)": 0.001,
  "Centimeters/second (cm/s)": 0.01,
  "Meters/second (m/s)": 1,

  "Kilometers/hour (km/h)": 0.277777778,
  "Kilometers/second (km/s)": 1000,

  "Miles/hour (mph)": 0.44704,
  "Miles/second (mi/s)": 1609.344,

  "Feet/second (ft/s)": 0.3048,
  "Feet/minute (ft/min)": 0.00508,

  "Inches/second (in/s)": 0.0254,
  "Yards/second (yd/s)": 0.9144,

  "Knots (kn)": 0.514444,
  "Mach": 340.29,
  "Speed of Light (c)": 299792458,
};

export default function SpeedConverter() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [from, setFrom] = useState("Kilometers/hour (km/h)");
  const [to, setTo] = useState("Meters/second (m/s)");

  const result =
    input === ""
      ? ""
      : (Number(input) * units[from]) / units[to];

  const displayResult =
    result === ""
      ? ""
      : Number.isInteger(result)
      ? result
      : parseFloat(result.toFixed(6));

  return (
    <div className="converter-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <h2>🚗 Speed Converter</h2>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter speed"
      />

      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        {Object.keys(units).map((unit) => (
          <option key={unit} value={unit}>
            {unit}
          </option>
        ))}
      </select>

      <select value={to} onChange={(e) => setTo(e.target.value)}>
        {Object.keys(units).map((unit) => (
          <option key={unit} value={unit}>
            {unit}
          </option>
        ))}
      </select>

      {input !== "" && (
        <h3>
          {input} {from} = {displayResult} {to}
        </h3>
      )}
    </div>
  );
}