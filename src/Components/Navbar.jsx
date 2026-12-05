import React, { useState, useEffect } from "react";
import "../Styles/Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import logo from "../assets/Logo.webp";

function readSavedUser() {
  try {
    const saved = JSON.parse(localStorage.getItem("user") || "{}");
    return {
      name: saved.name || "User",
      email: saved.email || "",
      role: saved.role || "user",
    };
  } catch {
    return { name: "User", email: "", role: "user" };
  }
}

export default function Navbar() {
  const navigate = useNavigate();
  const [user, setUser] = useState(readSavedUser);

  useEffect(() => {
    const syncUser = () => setUser(readSavedUser());
    window.addEventListener("userUpdated", syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener("userUpdated", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  const getInitial = (name) =>
    name && name.trim() ? name.trim().charAt(0).toUpperCase() : "U";

  const homePath =
    user.role === "admin"
      ? "/admin"
      : user.role === "manager"
      ? "/manager"
      : "/";

  const profilePath =
    user.role === "admin"
      ? "/admin/profile"
      : user.role === "manager"
      ? "/manager/profile"
      : "/profile";

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="main-container">
      <div className="nav-container">
        <div className="hotel-logo">
          <img
            src={logo}
            alt="Hotel Logo"
            onClick={() => navigate(homePath)}
            style={{ cursor: "pointer" }}
          />
        </div>

        <div className="nav-link">
          {user.role === "user" && (
            <>
              <ul><li><NavLink to="/" end className="links">Home</NavLink></li></ul>
              <ul><li><NavLink to="/rooms" className="links">Rooms</NavLink></li></ul>
              <ul><li><NavLink to="/my-bookings" className="links">My Bookings</NavLink></li></ul>
              <ul><li><NavLink to="/about" className="links">About</NavLink></li></ul>
              <ul><li><NavLink to="/contact" className="links">Contact</NavLink></li></ul>
            </>
          )}

          {user.role === "admin" && (
            <>
              <ul><li><NavLink to="/admin" end className="links">Admin Panel</NavLink></li></ul>
              <ul><li><NavLink to="/admin/profile" className="links">Profile</NavLink></li></ul>
            </>
          )}

          {user.role === "manager" && (
            <>
              <ul><li><NavLink to="/manager" end className="links">Manager Desk</NavLink></li></ul>
              <ul><li><NavLink to="/manager/profile" className="links">Profile</NavLink></li></ul>
            </>
          )}
        </div>

        <div className="nav-actions">
          <button
            type="button"
            className="profile-button"
            onClick={() => navigate(profilePath)}
          >
            <span className="profile-avatar">{getInitial(user.name)}</span>
            <span className="profile-name">
              {user.name} <small style={{ opacity: 0.7 }}>({user.role})</small>
            </span>
          </button>
          <button type="button" className="logout-link" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  );
}