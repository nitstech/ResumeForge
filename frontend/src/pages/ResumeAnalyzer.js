import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import ATSScoreCard from "../components/ATSScoreCard";
import { calculateATSScore } from "../utils/resumeUtils";
import "../components/ATSScoreCard.css";

function ResumeAnalyzer() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await API.get("/resume");
        setResume(res.data);
      } catch {
        setResume(null);
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Analyzing…</span>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="page">
        <div className="empty-state card" style={{ textAlign: "center", padding: "3rem" }}>
          <h2 className="card-title">No resume to analyze</h2>
          <p className="card-subtitle">Create your resume first to get ATS insights.</p>
          <button onClick={() => navigate("/resume/edit")} className="btn btn-primary btn-lg">
            Create Resume
          </button>
        </div>
      </div>
    );
  }

  const { tips } = calculateATSScore(resume);

  const checklist = [
    { label: "Full name provided", pass: !!resume.fullName?.trim() },
    { label: "Email address included", pass: !!resume.email?.trim() },
    { label: "Phone number added", pass: !!resume.phone?.trim() },
    { label: "Location specified", pass: !!resume.location?.trim() },
    { label: "Summary ≥ 80 characters", pass: resume.summary?.trim().length >= 80 },
    { label: "At least 5 skills listed", pass: (resume.skills?.length || 0) >= 5 },
    { label: "Work experience with descriptions", pass: resume.experience?.some((e) => e.description?.length >= 40) },
    { label: "Education entry complete", pass: resume.education?.some((e) => e.degree && e.institute) },
    { label: "At least 1 project", pass: (resume.projects?.length || 0) >= 1 },
    { label: "Certification added", pass: (resume.certifications?.length || 0) >= 1 },
    { label: "Social link provided", pass: Object.values(resume.socialLinks || {}).some((v) => v?.trim()) },
    { label: "Target role set", pass: !!resume.targetRole?.trim() },
  ];

  return (
    <div className="page">
      <div className="page-header">
        <h1 className="page-title">ATS Analyzer</h1>
        <p className="page-subtitle">
          See how well your resume performs against Applicant Tracking Systems
        </p>
      </div>

      <div className="ats-analyzer-grid">
        <ATSScoreCard resume={resume} />

        <div className="card">
          <h2 className="card-title">Completeness Checklist</h2>
          <p className="card-subtitle">
            {checklist.filter((c) => c.pass).length} of {checklist.length} checks passed
          </p>
          <ul className="ats-checklist">
            {checklist.map((item, i) => (
              <li key={i} className="ats-check-item">
                <span className={`ats-check-icon ${item.pass ? "ats-check-pass" : "ats-check-fail"}`}>
                  {item.pass ? "✓" : "✗"}
                </span>
                {item.label}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {tips.length > 0 && (
        <div className="card" style={{ marginTop: "1.25rem" }}>
          <h2 className="card-title">All Recommendations</h2>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {tips.map((tip, i) => (
              <li key={i} className={`ats-tip ats-tip-${tip.type}`}>
                {tip.type === "error" ? "!" : tip.type === "warn" ? "⚠" : "→"} {tip.text}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
        <Link to="/resume/edit" className="btn btn-primary">
          Improve Resume
        </Link>
        <Link to="/resume/live" className="btn btn-secondary">
          Open Live Editor
        </Link>
      </div>
    </div>
  );
}

export default ResumeAnalyzer;
