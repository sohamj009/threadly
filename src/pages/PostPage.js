import React, { useState } from "react";
import "./PostPage.css";
import { Link } from "react-router-dom";

export default function PostPage() {
 
  const [showPostModal, setShowPostModal] = useState(false);
  const [showCommunityModal, setShowCommunityModal] = useState(false);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

 
  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (comment.trim().length < 3) {
      setError("Comment must be at least 3 characters long.");
      return;
    }
    console.log("Comment posted:", comment);
    setComment("");
    setError("");
  };

  return (
    <div>
      
      <header>
        <Link to="/community" className="logo">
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
            <button onClick={() => setShowCommunityModal(true)}>
              Create Community
            </button>
            <Link to="/myposts">My Posts</Link>
            <Link to="/">Logout</Link>
          </div>
        </div>
      </header>

      
      <main className="main-container">
        {/* LEFT SIDEBAR */}
        <aside className="left-sidebar">
          <ul className="nav-menu">
            <li><Link to="/home">Home</Link></li>
            <li><Link to="/trending">Trending</Link></li>
            <li><Link to="/explore">Explore</Link></li>
            <li><Link to="/community" className="active">Communities</Link></li>
          </ul>
        </aside>

        {/* POST SECTION */}
        <section className="post-and-comments">
          <div className="post-card">
            <div className="post-content">
              <div className="post-author">
                <span>c/TechClub • Posted by u/john.doe 2h ago</span>
                <button className="follow-btn following">Following</button>
              </div>
              <h1 className="post-title">
                Join Our Annual Hackathon This Weekend!
              </h1>
              <p className="post-description">
                Get ready for 48 hours of coding, innovation, and fun.
                This year's theme is "Tech for Good".
              </p>
            </div>
          </div>

          
          <div className="comments-section">
            <h3>Comments</h3>
            <form className="comment-form" onSubmit={handleCommentSubmit}>
              <textarea
                placeholder="Add a comment..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              {error && <p className="error-text">{error}</p>}
              <button type="submit">Post</button>
            </form>
          </div>
        </section>
      </main>

      
      <button className="create-post-btn" onClick={() => setShowPostModal(true)}>
        +
      </button>

      
      {showPostModal && (
        <div className="modal-overlay" onClick={() => setShowPostModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create a New Post</h2>
            <form className="modal-form">
              <input type="text" placeholder="Title" required />
              <textarea rows="5" placeholder="Description" required></textarea>
              <select>
                <option>c/TechClub</option>
                <option>c/PhotographyClub</option>
              </select>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowPostModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Post
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      
      {showCommunityModal && (
        <div
          className="modal-overlay"
          onClick={() => setShowCommunityModal(false)}
        >
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Create a New Community</h2>
            <form className="modal-form">
              <input type="text" placeholder="Community Name" required />
              <textarea rows="4" placeholder="Description" required></textarea>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setShowCommunityModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
