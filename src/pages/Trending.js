import React, { useState } from "react";
import "./Trending.css";
import { Link } from "react-router-dom";

export default function Trending() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filter, setFilter] = useState("likes");

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="trending-page">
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
            <li><Link to="/trending" className="active">🔥 Trending</Link></li>
            <li><Link to="/explore">🔍 Explore</Link></li>
            <li><Link to="/community">🏘️ Communities</Link></li>
          </ul>
        </aside>

        {/* Trending Content */}
        <section className="trending-content-area">
          <div className="trending-header">
            <h1>Trending Posts</h1>
            <select
              className="filter-btn"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="likes">Most Likes</option>
              <option value="comments">Most Comments</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          <div className="post-feed">
            {/* Post 1 */}
            <div className="post-card">
              <div className="post-content">
                <p className="post-author">
                  c/General (5.8k followers) • Posted by u/campus.events 5 days ago
                </p>
                <Link to="/post" className="post-title">
                  Annual Music Fest Lineup Announced!
                </Link>
              </div>
              <div className="post-footer">
                <div className="post-action">❤️ 341 Likes</div>
                <div className="post-action">💬 102 Comments</div>
              </div>
            </div>

            {/* Post 2 */}
            <div className="post-card">
              <div className="post-image">
                <img
                  src="https://placehold.co/800x400/FDF6E3/1a1a1a?text=Job+Fair"
                  alt="Job Fair"
                />
              </div>
              <div className="post-content">
                <p className="post-author">
                  c/CareerHub (2.1k followers) • Posted by u/recruiter.jane 2 days ago
                </p>
                <Link to="/post" className="post-title">
                  Major Tech Companies Attending the Campus Job Fair Next Week
                </Link>
              </div>
              <div className="post-footer">
                <div className="post-action">❤️ 289 Likes</div>
                <div className="post-action">💬 88 Comments</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Floating Button */}
      <button className="create-post-btn" onClick={openModal}>+</button>

      {/* Create Post Modal */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create a new post</h2>
            </div>
            <form className="modal-form">
              <div className="form-group">
                <label>Title</label>
                <input type="text" placeholder="Enter a descriptive title" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea placeholder="What's on your mind?"></textarea>
              </div>
              <div className="form-group">
                <label>Select a Community</label>
                <select>
                  <option>c/TechClub</option>
                  <option>c/PhotographyClub</option>
                  <option>c/DebateTeam</option>
                  <option>c/General</option>
                </select>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Submit Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
