import React, { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import ResumeFormFields from "../components/ResumeFormFields";
import {
  initialFormData,
  parseResumeToForm,
  buildResumePayload,
} from "../utils/resumeUtils";
import "./ResumeForm.css";

function ResumeForm() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [formData, setFormData] = useState({ ...initialFormData });

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await API.get("/resume");
        setFormData(parseResumeToForm(res.data));
      } catch {
        // create mode
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSocialChange = (field, value) => {
    setFormData({
      ...formData,
      socialLinks: { ...formData.socialLinks, [field]: value },
    });
  };

  const handleArrayChange = (section, index, field, value) => {
    const updated = [...formData[section]];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, [section]: updated });
  };

  const addItem = (section, empty) => {
    setFormData({ ...formData, [section]: [...formData[section], { ...empty }] });
  };

  const removeItem = (section, index) => {
    if (formData[section].length <= 1) return;
    setFormData({ ...formData, [section]: formData[section].filter((_, i) => i !== index) });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      await API.post("/resume", buildResumePayload(formData));
      setMessage({ type: "success", text: "Resume saved successfully!" });
      setTimeout(() => navigate("/dashboard"), 1200);
    } catch {
      setMessage({ type: "error", text: "Failed to save resume. Please try again." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Loading resume…</span>
      </div>
    );
  }

  return (
    <div className="page resume-form-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Edit Resume</h1>
          <p className="page-subtitle">
            Fill in each section below, or use the{" "}
            <button type="button" className="inline-link" onClick={() => navigate("/resume/live")}>
              Live Editor
            </button>{" "}
            for real-time preview.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="resume-form card">
        <ResumeFormFields
          formData={formData}
          onChange={handleChange}
          onSocialChange={handleSocialChange}
          onArrayChange={handleArrayChange}
          onAdd={addItem}
          onRemove={removeItem}
        />

        {message.text && (
          <p className={message.type === "success" ? "form-success" : "form-error"}>
            {message.text}
          </p>
        )}

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate("/dashboard")}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary btn-lg" disabled={saving}>
            {saving ? "Saving…" : "Save Resume"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ResumeForm;
