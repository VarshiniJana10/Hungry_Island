import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import MenuPage from "./MenuPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuPage />} />
      </Routes>
    </BrowserRouter>
  );
}