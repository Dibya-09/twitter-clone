 import { Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/signup" element={<Signup />} />
      <Route path="*" element={<Signup />} />
    </Routes>
  );
}