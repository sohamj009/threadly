import React, { useState } from "react";
import "./Explore.css";
import { Link } from "react-router-dom";

export default function Explore() {
  const [filter, setFilter] = useState("newest");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="explore-page">
      {/* Header */}
      <header className="header">
        <Link to="/home" className="logo">
          <div className="logo-circle"></div>
          <h1 className="logo-name">THREADLY</h1>
        </Link>

        <div className="search-bar">
          <input type="text" placeholder="Search Threadly" />
        </div>

        <div className="profile-section">
          <div className="profile-icon">JD</div>
          <div className="profile-dropdown">
            <Link to="/profile">Profile</Link>
            <Link to="/create-community">Create Community</Link>
            <Link to="/my-posts">My Posts</Link>
            <Link to="/">Logout</Link>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <main className="main-container">
        {/* Sidebar */}
        <aside className="left-sidebar">
          <ul className="nav-menu">
            <li><Link to="/home">🏠 Home</Link></li>
            <li><Link to="/trending">🔥 Trending</Link></li>
            <li><Link to="/explore" className="active">🔍 Explore</Link></li>
            <li><Link to="/community">🏘️ Communities</Link></li>
          </ul>
        </aside>

        {/* Explore Section */}
        <section className="explore-content">
          <div className="explore-header">
            <h1>Explore Popular Communities</h1>
            <select
              className="filter-select"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="newest">Newest</option>
              <option value="mostLiked">Most Liked</option>
              <option value="mostCommented">Most Commented</option>
            </select>
          </div>

          <div className="community-list">
            <div className="community-card">
              <h2>c/TechClub</h2>
              <p>A place for coders, developers, and tech enthusiasts.</p>
              <div className="community-footer">
                <span>5.2k members</span>
                <button className="follow-btn">Follow</button>
              </div>
            </div>

            <div className="community-card">
              <h2>c/ArtSociety</h2>
              <p>For creative minds who love sketching, painting, and design.</p>
              <div className="community-footer">
                <span>3.1k members</span>
                <button className="follow-btn">Follow</button>
              </div>
            </div>

            <div className="community-card">
              <h2>c/SportsClub</h2>
              <p>All about college tournaments, updates, and achievements.</p>
              <div className="community-footer">
                <span>2.8k members</span>
                <button className="follow-btn">Follow</button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Create Button */}
      <button className="create-btn" onClick={openModal}>+</button>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create a New Community</h2>
            <form className="modal-form">
              <input type="text" placeholder="Community Name" required />
              <textarea placeholder="Describe your community..." required></textarea>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn-primary">Create</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
