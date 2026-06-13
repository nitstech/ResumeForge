import React, { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import { useAuth } from "../context/AuthContext";
import ATSScoreCard from "../components/ATSScoreCard";
import { exportResumeJSON, TEMPLATES } from "../utils/resumeUtils";
import "./Dashboard.css";

function Dashboard() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await API.get("/resume");
        setResume(res.data);
      } catch (err) {
        if (err.response?.status !== 404) {
          console.error("Failed to fetch resume", err);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  const handleDelete = async () => {
    if (!window.confirm("Delete your resume? This cannot be undone.")) return;
    try {
      await API.delete("/resume");
      setResume(null);
    } catch {
      alert("Failed to delete resume.");
    }
  };

  const handleImport = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const data = JSON.parse(text);
      const res = await API.post("/resume", data);
      setResume(res.data.resume || data);
      alert("Resume imported successfully!");
    } catch {
      alert("Invalid JSON file. Please check the format.");
    }
    e.target.value = "";
  };

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Loading your dashboard…</span>
      </div>
    );
  }

  const hasResume = !!resume;
  const skillCount = resume?.skills?.length || 0;
  const expCount = resume?.experience?.length || 0;
  const projectCount = resume?.projects?.length || 0;
  const certCount = resume?.certifications?.length || 0;
  const templateLabel = TEMPLATES.find((t) => t.id === resume?.template)?.label || "Classic";

  return (
    <div className="page dashboard">
      <div className="page-header">
        <h1 className="page-title">
          Hello, {user?.name?.split(" ")[0] || "there"} 👋
        </h1>
        <p className="page-subtitle">
          {hasResume
            ? "Your resume is ready. Analyze, edit, or export it anytime."
            : "You haven't created a resume yet. Let's get started."}
        </p>
      </div>

      {hasResume && (
        <div style={{ marginBottom: "1.25rem" }}>
          <ATSScoreCard resume={resume} compact />
        </div>
      )}

      <div className="dashboard-stats">
        <div className="stat-card card">
          <span className="stat-label">Status</span>
          <span className={`badge ${hasResume ? "badge-success" : "badge-muted"}`}>
            {hasResume ? "Complete" : "Not started"}
          </span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">Skills</span>
          <span className="stat-value">{skillCount}</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">Experience</span>
          <span className="stat-value">{expCount}</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">Projects</span>
          <span className="stat-value">{projectCount}</span>
        </div>
        <div className="stat-card card">
          <span className="stat-label">Certs</span>
          <span className="stat-value">{certCount}</span>
        </div>
        {hasResume && (
          <div className="stat-card card">
            <span className="stat-label">Template</span>
            <span className="stat-value stat-value-sm">{templateLabel}</span>
          </div>
        )}
      </div>

      <div className="dashboard-grid">
        {hasResume ? (
          <div className="resume-summary card">
            <div className="section-header">
              <div>
                <h2 className="card-title">{resume.fullName}</h2>
                <p className="card-subtitle">
                  {resume.targetRole || "Professional"}
                  {resume.email ? ` · ${resume.email}` : ""}
                </p>
              </div>
              <span className="badge badge-success">Saved</span>
            </div>

            {resume.summary && <p className="summary-text">{resume.summary}</p>}

            {resume.skills?.length > 0 && (
              <div className="skill-tags" style={{ marginBottom: "1rem" }}>
                {resume.skills.slice(0, 8).map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
                {resume.skills.length > 8 && (
                  <span className="skill-tag">+{resume.skills.length - 8} more</span>
                )}
              </div>
            )}

            <div className="dashboard-actions">
              <Link to="/resume/live" className="btn btn-primary">Live Editor</Link>
              <Link to="/resume/preview" className="btn btn-secondary">Preview & PDF</Link>
              <Link to="/resume/analyze" className="btn btn-secondary">ATS Analyzer</Link>
              <button onClick={() => exportResumeJSON(resume)} className="btn btn-secondary">
                Export JSON
              </button>
              <button onClick={handleDelete} className="btn btn-danger">Delete</button>
            </div>
          </div>
        ) : (
          <div className="empty-state card">
            <div className="empty-icon">📄</div>
            <h2 className="card-title">No resume yet</h2>
            <p className="card-subtitle">
              Create your first resume with our guided form, or import a JSON backup.
            </p>
            <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", flexWrap: "wrap" }}>
              <button onClick={() => navigate("/resume/live")} className="btn btn-primary btn-lg">
                Live Editor
              </button>
              <button onClick={() => fileInputRef.current?.click()} className="btn btn-secondary btn-lg">
                Import JSON
              </button>
            </div>
          </div>
        )}

        <div className="quick-links card">
          <h3 className="section-title">Quick actions</h3>
          <ul className="quick-list">
            <li>
              <button onClick={() => navigate("/resume/live")} className="quick-item">
                <span className="quick-item-icon">⚡</span>
                <div>
                  <strong>Live Editor</strong>
                  <span>Split-screen editing with instant preview</span>
                </div>
              </button>
            </li>
            <li>
              <button onClick={() => navigate("/resume/analyze")} className="quick-item" disabled={!hasResume}>
                <span className="quick-item-icon">📊</span>
                <div>
                  <strong>ATS Analyzer</strong>
                  <span>Score & optimize for job applications</span>
                </div>
              </button>
            </li>
            <li>
              <button onClick={() => navigate("/resume/preview")} className="quick-item" disabled={!hasResume}>
                <span className="quick-item-icon">👁</span>
                <div>
                  <strong>Preview & Download PDF</strong>
                  <span>3 templates, print-ready export</span>
                </div>
              </button>
            </li>
            <li>
              <button onClick={() => fileInputRef.current?.click()} className="quick-item">
                <span className="quick-item-icon">📥</span>
                <div>
                  <strong>Import JSON backup</strong>
                  <span>Restore a previously exported resume</span>
                </div>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <input ref={fileInputRef} type="file" accept=".json" hidden onChange={handleImport} />
    </div>
  );
}

export default Dashboard;
