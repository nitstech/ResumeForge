import React, { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/api";
import ResumeDocument from "../components/ResumeDocument";
import { TEMPLATES, exportResumeJSON } from "../utils/resumeUtils";
import { downloadResumePDF } from "../utils/pdfExport";
import "./ResumePreview.css";

function ResumePreview() {
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(true);
  const [template, setTemplate] = useState("classic");
  const [downloading, setDownloading] = useState(false);
  const resumeRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await API.get("/resume");
        setResume(res.data);
        setTemplate(res.data.template || "classic");
      } catch {
        setResume(null);
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  const handleTemplateChange = async (newTemplate) => {
    setTemplate(newTemplate);
    if (resume) {
      try {
        await API.post("/resume", { ...resume, template: newTemplate });
        setResume({ ...resume, template: newTemplate });
      } catch {
        // preview still works locally
      }
    }
  };

  const handlePrint = () => window.print();

  const handlePDF = async () => {
    setDownloading(true);
    try {
      await downloadResumePDF(resumeRef.current, resume?.fullName || "resume");
    } catch {
      alert("PDF download failed. Try Print instead.");
    } finally {
      setDownloading(false);
    }
  };

  const handleExportJSON = () => exportResumeJSON(resume);

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Loading preview…</span>
      </div>
    );
  }

  if (!resume) {
    return (
      <div className="page">
        <div className="empty-state card" style={{ textAlign: "center", padding: "3rem" }}>
          <h2 className="card-title">No resume to preview</h2>
          <p className="card-subtitle">Create your resume first, then come back here.</p>
          <button onClick={() => navigate("/resume/edit")} className="btn btn-primary btn-lg">
            Create Resume
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="preview-page">
      <div className="preview-toolbar no-print">
        <div className="page-header" style={{ margin: 0 }}>
          <h1 className="page-title">Resume Preview</h1>
          <p className="page-subtitle">Choose a template and export your resume</p>
        </div>
        <div className="preview-toolbar-actions">
          <Link to="/resume/edit" className="btn btn-secondary">Edit</Link>
          <button onClick={handleExportJSON} className="btn btn-secondary">Export JSON</button>
          <button onClick={handlePrint} className="btn btn-secondary">Print</button>
          <button onClick={handlePDF} className="btn btn-primary" disabled={downloading}>
            {downloading ? "Generating…" : "Download PDF"}
          </button>
        </div>
      </div>

      <div className="template-switcher no-print">
        {TEMPLATES.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`template-tab ${template === t.id ? "active" : ""}`}
            onClick={() => handleTemplateChange(t.id)}
          >
            <strong>{t.label}</strong>
            <span>{t.desc}</span>
          </button>
        ))}
      </div>

      <div ref={resumeRef}>
        <ResumeDocument resume={resume} template={template} />
      </div>
    </div>
  );
}

export default ResumePreview;
