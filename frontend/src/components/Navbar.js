import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <header className="navbar no-print">
      <div className="navbar-inner">
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="navbar-brand">
          <span className="brand-icon">◈</span>
          <span className="brand-text">ResumeForge</span>
        </Link>

        <nav className="navbar-links">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard" className={`nav-link ${location.pathname === "/dashboard" ? "active" : ""}`}>
                Dashboard
              </Link>
              <Link to="/resume/live" className={`nav-link ${isActive("/resume/live") ? "active" : ""}`}>
                Live Editor
              </Link>
              <Link to="/resume/analyze" className={`nav-link ${isActive("/resume/analyze") ? "active" : ""}`}>
                ATS Analyzer
              </Link>
              <Link to="/resume/preview" className={`nav-link ${isActive("/resume/preview") ? "active" : ""}`}>
                Preview
              </Link>
              <div className="nav-divider" />
              <span className="nav-user">{user?.name?.split(" ")[0] || "User"}</span>
              <button onClick={handleLogout} className="btn btn-ghost btn-sm">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-ghost btn-sm">Sign in</Link>
              <Link to="/signup" className="btn btn-primary btn-sm">Get started</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
