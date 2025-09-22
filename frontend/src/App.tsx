import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar.jsx";
import Freelancers from "./pages/freelancer.jsx";
import Projects from "./pages/project.jsx";
import Proposals from "./pages/proposal.jsx";

const App: React.FC = () => {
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
};

export default App;