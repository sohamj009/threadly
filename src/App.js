import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";


import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Trending from "./pages/Trending";
import Explore from "./pages/Explore";
import Search from "./pages/Search";
import Community from "./pages/Community";
import PostPage from "./pages/PostPage";
import UserProfile from "./pages/UserProfile";

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />


        <Route path="/home" element={<Home />} />
        <Route path="/trending" element={<Trending />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/search" element={<Search />} />
        <Route path="/community" element={<Community />} />
        <Route path="/post" element={<PostPage />} />
        <Route path="/profile" element={<UserProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
