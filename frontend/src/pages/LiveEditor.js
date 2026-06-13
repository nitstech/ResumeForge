import React, { useEffect, useState, useRef } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import ResumeFormFields from "../components/ResumeFormFields";
import ResumeDocument from "../components/ResumeDocument";
import {
  initialFormData,
  parseResumeToForm,
  buildResumePayload,
  formDataToPreview,
} from "../utils/resumeUtils";
import "./LiveEditor.css";

function LiveEditor() {
  const navigate = useNavigate();
  const previewRef = useRef(null);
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

  const handleSave = async () => {
    setSaving(true);
    setMessage({ type: "", text: "" });
    try {
      await API.post("/resume", buildResumePayload(formData));
      setMessage({ type: "success", text: "Resume saved!" });
      setTimeout(() => setMessage({ type: "", text: "" }), 2500);
    } catch {
      setMessage({ type: "error", text: "Failed to save." });
    } finally {
      setSaving(false);
    }
  };

  const previewData = formDataToPreview(formData);

  if (loading) {
    return (
      <div className="spinner-wrap">
        <div className="spinner" />
        <span>Loading editor…</span>
      </div>
    );
  }

  return (
    <div className="live-editor">
      <div className="live-editor-toolbar no-print">
        <div>
          <h1 className="page-title" style={{ margin: 0 }}>Live Editor</h1>
          <p className="page-subtitle" style={{ margin: "0.25rem 0 0" }}>
            Edit on the left — see changes instantly on the right
          </p>
        </div>
        <div className="live-editor-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? "Saving…" : "Save Resume"}
          </button>
        </div>
      </div>

      {message.text && (
        <p className={`live-editor-msg ${message.type === "success" ? "form-success" : "form-error"}`}>
          {message.text}
        </p>
      )}

      <div className="live-editor-split">
        <div className="live-editor-form card">
          <ResumeFormFields
            formData={formData}
            onChange={handleChange}
            onSocialChange={handleSocialChange}
            onArrayChange={handleArrayChange}
            onAdd={addItem}
            onRemove={removeItem}
          />
        </div>

        <div className="live-editor-preview">
          <div className="live-preview-label no-print">Live Preview</div>
          <div className="live-preview-scroll" ref={previewRef}>
            <ResumeDocument resume={previewData} template={formData.template} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LiveEditor;
