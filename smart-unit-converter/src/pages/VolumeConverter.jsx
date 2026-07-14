import { useState } from "react";
import { useNavigate } from "react-router-dom";

const units = {
  Milliliters: 1,
  Centiliters: 10,
  Deciliters: 100,
  Liters: 1000,
  Decaliters: 10000,
  Hectoliters: 100000,
  Kiloliters: 1000000,

  CubicCentimeters: 1,
  CubicMeters: 1000000000,

  Cups: 236.5882365,
  Gallons: 3785.411784,
};

export default function VolumeConverter() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [from, setFrom] = useState("Liters");
  const [to, setTo] = useState("Milliliters");

  const result =
    input === "" ? "" : (Number(input) * units[from]) / units[to];

  const displayResult =
    result === ""
      ? ""
      : Number.isInteger(result)
      ? result
      : parseFloat(result.toFixed(6));

  return (
    <div className="converter-page">
        <button onClick={() => navigate("/")}>
  ← Back
</button>
      <h2>🧪 Volume Converter</h2>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter value"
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