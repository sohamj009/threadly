import React, { useState } from "react";
import "./Home.css";
import { Link } from "react-router-dom";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="home-container">
      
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

      
      <main className="main-container">
      
        <aside className="left-sidebar">
          <ul className="nav-menu">
            <li><Link to="/home" className="active">🏠 Home</Link></li>
            <li><Link to="/trending">🔥 Trending</Link></li>
            <li><Link to="/explore">🔍 Explore</Link></li>
            <li><Link to="/community">🏘️ Communities</Link></li>
          </ul>
        </aside>

        
        <section className="post-feed">
          <div className="post-card">
            <div className="post-image">
              <img src="https://placehold.co/800x400/FDF6E3/1a1a1a?text=Event+Banner" alt="Post" />
            </div>
            <div className="post-content">
              <p className="post-author">
                c/TechClub (1.2k followers) • Posted by u/john.doe 2h ago
              </p>
              <Link to="/post" className="post-title">
                Join Our Annual Hackathon This Weekend!
              </Link>
            </div>
            <div className="post-footer">
              <div className="post-action">❤️ 128 Likes</div>
              <div className="post-action">💬 32 Comments</div>
            </div>
          </div>
        </section>
      </main>

      
      <button className="create-post-btn" onClick={openModal}>+</button>

      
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
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Post</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
