import React from "react";
import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Landing.css";

function Landing() {
  const { isAuthenticated, ready } = useAuth();

  if (!ready) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="landing">
      <div className="landing-bg">
        <div className="landing-glow landing-glow-1" />
        <div className="landing-glow landing-glow-2" />
      </div>

      <section className="hero">
        <div className="hero-badge">Professional resume builder</div>
        <h1 className="hero-title">
          Craft a resume that
          <br />
          <em>opens doors</em>
        </h1>
        <p className="hero-subtitle">
          Build, edit, and preview a polished resume in minutes. One account,
          one powerful profile — ready to share with employers.
        </p>
        <div className="hero-actions">
          <Link to="/signup" className="btn btn-primary btn-lg">
            Create free account
          </Link>
          <Link to="/login" className="btn btn-secondary btn-lg">
            Sign in
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="feature-icon">⚡</div>
          <h3>Live Editor</h3>
          <p>Split-screen editing with instant preview as you type — no guesswork.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">📊</div>
          <h3>ATS Analyzer</h3>
          <p>Score your resume against Applicant Tracking Systems with actionable tips.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">◈</div>
          <h3>3 Templates + PDF</h3>
          <p>Classic, Modern, and Minimal layouts with one-click PDF download.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">⬡</div>
          <h3>Projects & Certs</h3>
          <p>Showcase projects, certifications, and social links in one profile.</p>
        </div>
      </section>
    </div>
  );
}

export default Landing;
