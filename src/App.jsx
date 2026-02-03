import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import LearnScene from "./pages/LearnScene";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learn/scene" element={<LearnScene />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
