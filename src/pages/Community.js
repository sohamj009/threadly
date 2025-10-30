import React, { useState, useEffect } from "react";
import "./Community.css";

export default function Community() {
  // 🔹 useState: to store & update data dynamically
  const [searchTerm, setSearchTerm] = useState(""); // stores search box value
  const [filter, setFilter] = useState("followers"); // stores filter type
  const [error, setError] = useState(""); // stores validation errors
  const [communities, setCommunities] = useState([
    {
      name: "c/TechClub",
      description:
        "A community for all tech enthusiasts on campus. Share news, discuss trends, and collaborate on projects.",
      followers: 1200,
    },
    {
      name: "c/PhotographyClub",
      description:
        "For shutterbugs of all levels. Share your best shots, get feedback, and join photo walks.",
      followers: 876,
    },
    {
      name: "c/CareerHub",
      description:
        "Internship opportunities, resume workshops, and career advice from alumni and professionals.",
      followers: 2100,
    },
  ]);

  // 🔹 useEffect: example of side-effect (runs after render)
  useEffect(() => {
    // Normally, you would fetch data from backend here
    console.log("Communities loaded:", communities);
  }, []);

  // 🔹 Validation when searching
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.length > 30) {
      setError("Search term too long (max 30 characters)");
    } else {
      setError("");
    }
  };

  // 🔹 Filter logic (works with dropdown)
  const sortedCommunities = [...communities].sort((a, b) => {
    if (filter === "followers") return b.followers - a.followers;
    if (filter === "alphabetical") return a.name.localeCompare(b.name);
    return 0;
  });

  // 🔹 Filter search results
  const filteredCommunities = sortedCommunities.filter((community) =>
    community.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <header>
        <a href="/home" className="logo">
          <div className="logo-circle"></div>
          <h1 className="logo-name">THREADLY</h1>
        </a>

        <div className="search-bar">
          <input
            type="text"
            placeholder="Search Threadly"
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {error && <p style={{ color: "red", fontSize: "0.9rem" }}>{error}</p>}
        </div>

        <div className="profile-section">
          <div className="profile-icon">JD</div>
          <div className="profile-dropdown">
            <a href="#profile">Profile</a>
            <a href="#create-community">Create Community</a>
            <a href="#my-posts">My Posts</a>
            <a href="#logout">Logout</a>
          </div>
        </div>
      </header>

      <main className="main-container">
        <aside className="left-sidebar">
          <ul className="nav-menu">
            <li><a href="/home">Home</a></li>
            <li><a href="/trending">Trending</a></li>
            <li><a href="/explore">Explore</a></li>
            <li><a href="/community" className="active">Communities</a></li>
          </ul>
        </aside>

        <section className="explore-content-area">
          <div className="explore-header">
            <h1>Communities</h1>
            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="followers">Most Followers</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>

          <div className="communities-grid">
            {filteredCommunities.map((community, index) => (
              <div key={index} className="community-card">
                <div className="community-card-header">
                  <div className="community-card-avatar"></div>
                  <h2 className="community-card-name">{community.name}</h2>
                </div>
                <p className="community-card-description">
                  {community.description}
                </p>
                <div className="community-card-footer">
                  <span className="follower-count">
                    {community.followers} followers
                  </span>
                  <span className="view-btn">View</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
