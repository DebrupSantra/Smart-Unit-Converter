import PressureConverter from "./pages/PressureConverter";
import EnergyConverter from "./pages/EnergyConverter";
import DataStorageConverter from "./pages/DataStorageConverter";
import AreaConverter from "./pages/AreaConverter";
import SpeedConverter from "./pages/SpeedConverter";
import VolumeConverter from "./pages/VolumeConverter";
import TimeConverter from "./pages/TimeConverter";
import TemperatureConverter from "./pages/TemperatureConverter";
import WeightConverter from "./pages/WeightConverter";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import LengthConverter from "./pages/LengthConverter";

function App() {
  return (
    <BrowserRouter>
      <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/length" element={<LengthConverter />} />
  <Route path="/weight" element={<WeightConverter />} />
  <Route path="/temperature" element={<TemperatureConverter />} />
  <Route path="/time" element={<TimeConverter />} />
  <Route path="/volume" element={<VolumeConverter />} />
  <Route path="/speed" element={<SpeedConverter />} />
  <Route path="/area" element={<AreaConverter />} />
  <Route path="/data-storage" element={<DataStorageConverter />} />
  <Route path="/energy" element={<EnergyConverter />} />
  <Route path="/pressure" element={<PressureConverter />} />
</Routes>
    </BrowserRouter>
  );
}

export default App;