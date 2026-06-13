import React from "react";
import { Link } from "react-router-dom";
import { calculateATSScore } from "../utils/resumeUtils";
import "./ATSScoreCard.css";

function ATSScoreCard({ resume, compact = false }) {
  const { score, grade, tips, strengths } = calculateATSScore(resume);

  const scoreColor =
    score >= 80 ? "var(--success)" :
    score >= 60 ? "var(--warning)" :
    "var(--danger)";

  if (compact) {
    return (
      <div className="ats-compact card">
        <div className="ats-ring" style={{ "--score-color": scoreColor, "--score-pct": `${score}%` }}>
          <div className="ats-ring-inner">
            <span className="ats-score-num">{score}</span>
            <span className="ats-score-label">ATS Score</span>
          </div>
        </div>
        <div className="ats-compact-info">
          <div className="ats-grade" style={{ color: scoreColor }}>Grade: {grade}</div>
          <p className="ats-compact-desc">
            {score >= 80
              ? "Your resume is well-optimized for ATS systems."
              : `${tips.length} improvement${tips.length !== 1 ? "s" : ""} available.`}
          </p>
          <Link to="/resume/analyze" className="btn btn-secondary btn-sm">
            View full analysis
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="ats-full card">
      <div className="ats-full-header">
        <div className="ats-ring ats-ring-lg" style={{ "--score-color": scoreColor, "--score-pct": `${score}%` }}>
          <div className="ats-ring-inner">
            <span className="ats-score-num">{score}</span>
            <span className="ats-score-label">/ 100</span>
          </div>
        </div>
        <div>
          <h2 className="card-title">ATS Compatibility Score</h2>
          <p className="card-subtitle">
            Grade <strong style={{ color: scoreColor }}>{grade}</strong> — how well your resume passes automated screening
          </p>
        </div>
      </div>

      {strengths.length > 0 && (
        <div className="ats-strengths">
          <h3>Strengths</h3>
          <ul>
            {strengths.map((s, i) => (
              <li key={i} className="ats-tip ats-tip-success">✓ {s}</li>
            ))}
          </ul>
        </div>
      )}

      {tips.length > 0 && (
        <div className="ats-tips">
          <h3>Suggestions ({tips.length})</h3>
          <ul>
            {tips.slice(0, 5).map((tip, i) => (
              <li key={i} className={`ats-tip ats-tip-${tip.type}`}>
                {tip.type === "error" ? "!" : tip.type === "warn" ? "⚠" : "→"} {tip.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ATSScoreCard;
