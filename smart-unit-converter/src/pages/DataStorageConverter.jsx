import { useState } from "react";
import { useNavigate } from "react-router-dom";

const units = {
  // Bits
  "Bit (b)": 1 / 8,
  "Nibble": 0.5,

  // Bytes
  "Byte (B)": 1,

  // Decimal (SI)
  "Kilobyte (KB)": 1000,
  "Megabyte (MB)": 1000000,
  "Gigabyte (GB)": 1000000000,
  "Terabyte (TB)": 1000000000000,
  "Petabyte (PB)": 1000000000000000,

  // Binary (IEC)
  "Kibibyte (KiB)": 1024,
  "Mebibyte (MiB)": 1048576,
  "Gibibyte (GiB)": 1073741824,
  "Tebibyte (TiB)": 1099511627776,
  "Pebibyte (PiB)": 1125899906842624,
};

export default function DataStorageConverter() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [from, setFrom] = useState("Megabyte (MB)");
  const [to, setTo] = useState("Gigabyte (GB)");

  const result =
    input === ""
      ? ""
      : (Number(input) * units[from]) / units[to];

  const displayResult =
    result === ""
      ? ""
      : Number.isInteger(result)
      ? result
      : parseFloat(result.toFixed(10));

  return (
    <div className="converter-page">
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back
      </button>

      <h2>💾 Data Storage Converter</h2>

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