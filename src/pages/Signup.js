import React, { useState } from "react";
import "./Signup.css";
import { Link } from "react-router-dom";

export default function Signup() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.endsWith("@mitwpu.edu.in")) {
      setError("Please use your official MITWPU email address.");
      return;
    }

    console.log("Email submitted:", email);
    alert("Signup successful!");
  };

  return (
    <div className="signup-page">
      <header className="header">
        <Link to="/" className="logo">
          <div className="logo-circle"></div>
          <h1 className="logo-name">THREADLY</h1>
        </Link>
        <nav className="nav-links">
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </header>

      {/* Centered signup form */}
      <main className="signup-main">
        <div className="signup-box">
          <h1>Join Threadly</h1>
          <p>Enter your university email to get started.</p>

          <form onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="yourname@mitwpu.edu.in"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn">Continue</button>
          </form>

          <p className="login-link">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
