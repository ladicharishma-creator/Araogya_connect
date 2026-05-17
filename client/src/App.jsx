import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import SymptomChecker from "./pages/SymptomChecker";
import VideoCall from "./pages/VideoCall";
import MedicineTracker from "./pages/MedicineTracker";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/symptoms" element={<SymptomChecker />} />
        <Route path="/call/:roomId" element={<VideoCall />} />
        <Route path="/medicines" element={<MedicineTracker />} />
      </Routes>
    </BrowserRouter>
  );
}