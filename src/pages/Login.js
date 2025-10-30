import React, { useState } from "react";
import "./Login.css";
import { Link,useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    
    if (!email.endsWith("@mitwpu.edu.in")) {
      setError("Please use your official college email (ending with @collegename.edu.in)");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    
    console.log("Login successful!");
    console.log("Email:", email);
    console.log("Password:", password);
    navigate("/PostPage");

      };

  return (
    <div className="page-container">
      
      <header>
        <a href="#" className="logo">
          <div className="logo-circle"></div>
          <h1 className="logo-name">THREADLY</h1>
        </a>
        <nav className="nav-links">
          <a href="#about">About Us</a>
          <a href="#contact">Contact Us</a>
        </nav>
      </header>

      <main className="main-content">
        <section className="left-section">
          <h2>Connect, Share, and Discover.</h2>
          <p>Your central hub for campus life and updates.</p>
        </section>

        <section className="right-section">
          <form className="login-form-container" onSubmit={handleSubmit}>
            <div className="input-group">
              <input
                type="email"
                className="form-input"
                placeholder="University Email ID"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                className="form-input"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            
            {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}

            <div className="form-options">
              <a href="#forgot" className="forgot-password">
                Forgot Password?
              </a>
            </div>

            <button type="submit" className="btn btn-primary">
              Sign In
            </button>

            <div className="signup-prompt">
              New here? <Link to="/signup">Sign Up</Link>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}
