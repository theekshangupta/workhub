import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Freelancers from "./pages/freelancer";
import Projects from "./pages/project";
import Proposals from "./pages/proposal";

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/freelancers" element={<Freelancers />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/proposals" element={<Proposals />} />
          <Route path="*" element={<h2>Welcome to WorkHub!</h2>} />
        </Routes>
      </div>
    </div>
  );
}
