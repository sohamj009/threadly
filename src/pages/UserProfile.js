import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./UserProfile.css";

export default function UserProfile() {
  
  const [user, setUser] = useState({
    name: "John Doe",
    email: "john.doe@mitwpu.edu.in",
    bio: "Tech enthusiast and coder at MITWPU.",
  });

  
  const [isEditingName, setIsEditingName] = useState(false);
  const [isEditingPassword, setIsEditingPassword] = useState(false);
  const [newName, setNewName] = useState(user.name);
  const [passwords, setPasswords] = useState({ oldPass: "", newPass: "", confirmPass: "" });
  const [error, setError] = useState("");

  
  const handleNameChange = (e) => setNewName(e.target.value);

  const saveNewName = () => {
    if (newName.trim().length < 3) {
      setError("Name must be at least 3 characters.");
      return;
    }
    setUser({ ...user, name: newName });
    setIsEditingName(false);
    setError("");
  };

  const handlePasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswords({ ...passwords, [name]: value });
  };

  const saveNewPassword = () => {
    if (passwords.newPass.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (passwords.newPass !== passwords.confirmPass) {
      setError("Passwords do not match.");
      return;
    }
    setError("");
    setPasswords({ oldPass: "", newPass: "", confirmPass: "" });
    setIsEditingPassword(false);
    alert("Password updated successfully ✅");
  };

  return (
    <div className="profile-page">
      {/* -------- HEADER -------- */}
      <header className="header">
        <Link to="/home" className="logo">
          <div className="logo-circle"></div>
          <h1 className="logo-name">THREADLY</h1>
        </Link>

        <div className="search-bar">
          <input type="text" placeholder="Search Threadly..." />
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
            <li><Link to="/home">🏠 Home</Link></li>
            <li><Link to="/trending">🔥 Trending</Link></li>
            <li><Link to="/explore">🔍 Explore</Link></li>
            <li><Link to="/community">🏘️ Communities</Link></li>
            <li><Link to="/profile" className="active">👤 Profile</Link></li>
          </ul>
        </aside>

  
        <section className="profile-section-main">
          <div className="profile-card">
            <div className="avatar-circle">JD</div>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
            <p>{user.bio}</p>

            <div className="profile-actions">
              <button onClick={() => setIsEditingName(true)}>Edit Name</button>
              <button onClick={() => setIsEditingPassword(true)}>Change Password</button>
            </div>
          </div>

          <div className="posts-section">
            <h2>Your Posts</h2>
            <div className="user-post">
              <h3>Hackathon Highlights</h3>
              <p>Had an amazing time at MITWPU Hackathon! 🧠💻</p>
            </div>
            <div className="user-post">
              <h3>Welcome Freshers!</h3>
              <p>Join our community meetup this weekend.</p>
            </div>
          </div>
        </section>
      </main>

      {/* -------- Modals -------- */}
      {isEditingName && (
        <div className="modal-overlay" onClick={() => setIsEditingName(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Edit Name</h3>
            <input type="text" value={newName} onChange={handleNameChange} />
            {error && <p className="error-text">{error}</p>}
            <div className="modal-buttons">
              <button onClick={() => setIsEditingName(false)}>Cancel</button>
              <button onClick={saveNewName}>Save</button>
            </div>
          </div>
        </div>
      )}

      {isEditingPassword && (
        <div className="modal-overlay" onClick={() => setIsEditingPassword(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Change Password</h3>
            <input
              type="password"
              name="oldPass"
              placeholder="Old Password"
              value={passwords.oldPass}
              onChange={handlePasswordChange}
            />
            <input
              type="password"
              name="newPass"
              placeholder="New Password"
              value={passwords.newPass}
              onChange={handlePasswordChange}
            />
            <input
              type="password"
              name="confirmPass"
              placeholder="Confirm New Password"
              value={passwords.confirmPass}
              onChange={handlePasswordChange}
            />
            {error && <p className="error-text">{error}</p>}
            <div className="modal-buttons">
              <button onClick={() => setIsEditingPassword(false)}>Cancel</button>
              <button onClick={saveNewPassword}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
