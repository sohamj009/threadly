import React, { useState } from "react";
import "./Search.css";
import { Link } from "react-router-dom";

export default function Search() {
  const [query, setQuery] = useState("");
  const [activeTab, setActiveTab] = useState("communities");

  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", query);
  };

  return (
    <div className="search-page">
      <header className="header">
        <Link to="/home" className="logo">
          <div className="logo-circle"></div>
          <h1 className="logo-name">THREADLY</h1>
        </Link>

        <form className="search-bar" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search Threadly..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </form>

        <div className="profile-section">
          <div className="profile-icon">JD</div>
        </div>
      </header>

      <main className="main-container">
        <aside className="left-sidebar">
          <ul className="nav-menu">
            <li><Link to="/home">🏠 Home</Link></li>
            <li><Link to="/trending">🔥 Trending</Link></li>
            <li><Link to="/explore">🔍 Explore</Link></li>
            <li><Link to="/community">🏘️ Communities</Link></li>
          </ul>
        </aside>

        <section className="results-section">
          <div className="tabs">
            <button
              className={activeTab === "communities" ? "active" : ""}
              onClick={() => setActiveTab("communities")}
            >
              Communities
            </button>
            <button
              className={activeTab === "posts" ? "active" : ""}
              onClick={() => setActiveTab("posts")}
            >
              Posts
            </button>
          </div>

          {activeTab === "communities" ? (
            <div className="result-list">
              <div className="result-card">
                <h3>c/TechClub</h3>
                <p>Tech enthusiasts and developers.</p>
              </div>
              <div className="result-card">
                <h3>c/PhotographyClub</h3>
                <p>Capture the world through your lens.</p>
              </div>
            </div>
          ) : (
            <div className="result-list">
              <div className="result-card">
                <h3>Annual Hackathon Kicks Off!</h3>
                <p>Posted by u/john.doe in c/TechClub</p>
              </div>
              <div className="result-card">
                <h3>Best Cameras for College Projects</h3>
                <p>Posted by u/sarah in c/PhotographyClub</p>
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
