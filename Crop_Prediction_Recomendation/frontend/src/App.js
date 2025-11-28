import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import CropRecommendation from "./pages/CropRecommendation";
import CropPrediction from "./pages/CropPrediction";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recommendation" element={<CropRecommendation />} />
        <Route path="/prediction" element={<CropPrediction />} />
      </Routes>
    </Router>
  );
}

export default App;