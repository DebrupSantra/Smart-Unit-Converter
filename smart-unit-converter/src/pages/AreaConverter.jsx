    import { useState } from "react";
import { useNavigate } from "react-router-dom";

const units = {
  // Metric
  "Square Millimeters (mm²)": 0.000001,
  "Square Centimeters (cm²)": 0.0001,
  "Square Decimeters (dm²)": 0.01,
  "Square Meters (m²)": 1,
  "Square Dekameters (dam²)": 100,
  "Square Hectometers (hm²)": 10000,
  "Square Kilometers (km²)": 1000000,

  // Metric land units
  "Are (a)": 100,
  "Hectare (ha)": 10000,

  // Imperial
  "Square Inches (in²)": 0.00064516,
  "Square Feet (ft²)": 0.09290304,
  "Square Yards (yd²)": 0.83612736,
  "Square Miles (mi²)": 2589988.110336,

  // Land units
  "Acres": 4046.8564224,
  "Square Rods": 25.29285264,
  "Square Chains": 404.68564224,
  "Square Perches": 25.29285264,
  "Square Furlongs": 40468.564224,

  // Asian units
  "Bigha (India)": 2508.382,
  "Katha (India)": 126.441,
  "Dhur (India)": 16.93,

  // Japanese
  "Tsubo": 3.305785,

  // Chinese
  "Mu (Chinese)": 666.6667,
};

export default function AreaConverter() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [from, setFrom] = useState("Square Meters (m²)");
  const [to, setTo] = useState("Square Feet (ft²)");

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

      <h2>📐 Area Converter</h2>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter area"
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