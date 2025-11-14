import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../style.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = (e) => {
    e.preventDefault(); // prevent default navigation
    // Clear access token from localStorage
    localStorage.removeItem("access");
    localStorage.clear(); 
    // Redirect to login page
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-title">ToDo App</h2>
      <nav className="sidebar-nav">
        <NavLink
          to="/dashboard"
          className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/tasks"
          className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}
        >
          Tasks
        </NavLink>
        <NavLink
          to="/profile"
          className={({ isActive }) => (isActive ? "sidebar-link active" : "sidebar-link")}
        >
          Profile
        </NavLink>

        {/* Logout as NavLink */}
        <NavLink
          to="/logout" // dummy path, won't actually navigate
          onClick={handleLogout}
          className="sidebar-link"
        >
          Logout
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
