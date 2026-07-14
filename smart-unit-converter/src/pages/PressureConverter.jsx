import { useState } from "react";
import { useNavigate } from "react-router-dom";

const units = {
  // SI
  "Pascal (Pa)": 1,
  "Kilopascal (kPa)": 1000,
  "Megapascal (MPa)": 1000000,
  "Gigapascal (GPa)": 1000000000,

  // Bar
  "Bar": 100000,
  "Millibar (mbar)": 100,
  "Microbar (µbar)": 0.1,

  // Atmosphere
  "Standard Atmosphere (atm)": 101325,
  "Technical Atmosphere (at)": 98066.5,

  // Torr
  "Torr": 133.322368421,
  "Millimeter of Mercury (mmHg)": 133.322387415,
  "Centimeter of Mercury (cmHg)": 1333.22387415,
  "Inch of Mercury (inHg)": 3386.38815789,

  // Water
  "Millimeter of Water (mmH₂O)": 9.80665,
  "Centimeter of Water (cmH₂O)": 98.0665,
  "Meter of Water (mH₂O)": 9806.65,
  "Inch of Water (inH₂O)": 249.08891,
  "Foot of Water (ftH₂O)": 2989.06692,

  // Imperial
  "Pound per Square Inch (psi)": 6894.75729317,
  "KSI": 6894757.29317,

  // CGS
  "Barye (Ba)": 0.1,

  // Others
  "Dyne/cm²": 0.1,
  "Kilogram-force/cm² (kgf/cm²)": 98066.5,
  "Kilogram-force/m² (kgf/m²)": 9.80665,
};

export default function PressureConverter() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [from, setFrom] = useState("Pascal (Pa)");
  const [to, setTo] = useState("Kilopascal (kPa)");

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

      <h2>🌡️ Pressure Converter</h2>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter pressure"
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