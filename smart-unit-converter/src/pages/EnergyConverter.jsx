import { useState } from "react";
import { useNavigate } from "react-router-dom";

const units = {
  // SI
  "Joule (J)": 1,
  "Kilojoule (kJ)": 1000,
  "Megajoule (MJ)": 1000000,
  "Gigajoule (GJ)": 1000000000,

  // Watt-hour
  "Watt-hour (Wh)": 3600,
  "Kilowatt-hour (kWh)": 3600000,
  "Megawatt-hour (MWh)": 3600000000,

  // Calories
  "Calorie (cal)": 4.184,
  "Kilocalorie (kcal)": 4184,

  // Electrical
  "Electronvolt (eV)": 1.602176634e-19,
  "Kiloelectronvolt (keV)": 1.602176634e-16,
  "Megaelectronvolt (MeV)": 1.602176634e-13,
  "Gigaelectronvolt (GeV)": 1.602176634e-10,

  // Mechanical / Imperial
  "Foot-pound (ft·lbf)": 1.3558179483314,
  "British Thermal Unit (BTU)": 1055.05585262,
  "Therm (US)": 105480400,
  "Erg": 0.0000001,
  "Ton of TNT": 4184000000,
};

export default function EnergyConverter() {
  const navigate = useNavigate();

  const [input, setInput] = useState("");
  const [from, setFrom] = useState("Joule (J)");
  const [to, setTo] = useState("Kilojoule (kJ)");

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

      <h2>⚡ Energy Converter</h2>

      <input
        type="number"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter energy"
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