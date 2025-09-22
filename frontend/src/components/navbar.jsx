import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const navStyle = {
    padding: "10px 20px",
    backgroundColor: "#222",
    color: "#fff",
    display: "flex",
    gap: "20px",
    alignItems: "center"
  };

  const linkStyle = {
    color: "#fff",
    textDecoration: "none",
    fontWeight: "bold"
  };

  return (
    <nav style={navStyle}>
      <h2 style={{ marginRight: "auto" }}>WorkHub</h2>
      <Link to="/freelancers" style={linkStyle}>Freelancers</Link>
      <Link to="/projects" style={linkStyle}>Projects</Link>
      <Link to="/proposals" style={linkStyle}>Proposals</Link>
    </nav>
  );
}
