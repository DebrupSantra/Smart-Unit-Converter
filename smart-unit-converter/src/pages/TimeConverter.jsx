import { useState } from "react";
import { useNavigate } from "react-router-dom";

const units = {
  Seconds: 1,
  Minutes: 60,
  Hours: 3600,
  Days: 86400,
  Weeks: 604800,
  Months: 2629800,
  Years: 31557600,
};

export default function TimeConverter() {
  const navigate = useNavigate();
  const [input, setInput] = useState("");
  const [from, setFrom] = useState("Hours");
  const [to, setTo] = useState("Minutes");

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
      <h2>⏰ Time Converter</h2>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(Number(e.target.value))}
      />

      <select value={from} onChange={(e) => setFrom(e.target.value)}>
        {Object.keys(units).map((unit) => (
          <option key={unit}>{unit}</option>
        ))}
      </select>

      <select value={to} onChange={(e) => setTo(e.target.value)}>
        {Object.keys(units).map((unit) => (
          <option key={unit}>{unit}</option>
        ))}
      </select>

      <h3>
  {input} {from} = {displayResult} {to}
</h3>
    </div>
  );
}