import React from "react";
import {
  emptyExperience,
  emptyEducation,
  emptyProject,
  emptyCertification,
  TEMPLATES,
} from "../utils/resumeUtils";

function ResumeFormFields({ formData, onChange, onArrayChange, onSocialChange, onAdd, onRemove }) {
  return (
    <>
      <section className="form-section">
        <h2 className="form-section-title">Personal Information</h2>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Full Name *</label>
            <input name="fullName" className="form-input" placeholder="Jane Doe"
              value={formData.fullName} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Target Role</label>
            <input name="targetRole" className="form-input" placeholder="Senior Software Engineer"
              value={formData.targetRole} onChange={onChange} />
          </div>
        </div>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Email *</label>
            <input name="email" type="email" className="form-input" placeholder="jane@example.com"
              value={formData.email} onChange={onChange} required />
          </div>
          <div className="form-group">
            <label className="form-label">Phone</label>
            <input name="phone" className="form-input" placeholder="+1 (555) 000-0000"
              value={formData.phone} onChange={onChange} />
          </div>
        </div>
        <div className="form-group">
          <label className="form-label">Location</label>
          <input name="location" className="form-input" placeholder="San Francisco, CA"
            value={formData.location} onChange={onChange} />
        </div>
        <div className="form-group">
          <label className="form-label">Professional Summary</label>
          <textarea name="summary" className="form-textarea"
            placeholder="Brief overview of your experience and goals…"
            value={formData.summary} onChange={onChange} />
          <span className="char-count">{formData.summary.length} characters</span>
        </div>
      </section>

      <section className="form-section">
        <h2 className="form-section-title">Social Links</h2>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">LinkedIn</label>
            <input className="form-input" placeholder="linkedin.com/in/janedoe"
              value={formData.socialLinks.linkedin}
              onChange={(e) => onSocialChange("linkedin", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">GitHub</label>
            <input className="form-input" placeholder="github.com/janedoe"
              value={formData.socialLinks.github}
              onChange={(e) => onSocialChange("github", e.target.value)} />
          </div>
        </div>
        <div className="form-grid-2">
          <div className="form-group">
            <label className="form-label">Portfolio</label>
            <input className="form-input" placeholder="janedoe.dev"
              value={formData.socialLinks.portfolio}
              onChange={(e) => onSocialChange("portfolio", e.target.value)} />
          </div>
          <div className="form-group">
            <label className="form-label">Twitter / X</label>
            <input className="form-input" placeholder="@janedoe"
              value={formData.socialLinks.twitter}
              onChange={(e) => onSocialChange("twitter", e.target.value)} />
          </div>
        </div>
      </section>

      <section className="form-section">
        <h2 className="form-section-title">Template</h2>
        <div className="template-picker">
          {TEMPLATES.map((t) => (
            <label key={t.id} className={`template-option ${formData.template === t.id ? "active" : ""}`}>
              <input type="radio" name="template" value={t.id}
                checked={formData.template === t.id}
                onChange={onChange} />
              <strong>{t.label}</strong>
              <span>{t.desc}</span>
            </label>
          ))}
        </div>
      </section>

      <section className="form-section">
        <h2 className="form-section-title">Skills</h2>
        <div className="form-group">
          <label className="form-label">Skills (comma separated)</label>
          <input name="skills" className="form-input"
            placeholder="JavaScript, React, Node.js, MongoDB, AWS"
            value={formData.skills} onChange={onChange} />
        </div>
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2 className="form-section-title" style={{ margin: 0 }}>Work Experience</h2>
          <button type="button" className="btn btn-secondary btn-sm"
            onClick={() => onAdd("experience", emptyExperience)}>+ Add</button>
        </div>
        {formData.experience.map((exp, index) => (
          <div key={index} className="dynamic-item">
            <div className="dynamic-item-header">
              <span className="dynamic-item-label">Position {index + 1}</span>
              {formData.experience.length > 1 && (
                <button type="button" className="btn btn-ghost btn-sm"
                  onClick={() => onRemove("experience", index)}>Remove</button>
              )}
            </div>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Company</label>
                <input className="form-input" placeholder="Acme Corp" value={exp.company}
                  onChange={(e) => onArrayChange("experience", index, "company", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Role</label>
                <input className="form-input" placeholder="Software Engineer" value={exp.role}
                  onChange={(e) => onArrayChange("experience", index, "role", e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Duration</label>
              <input className="form-input" placeholder="Jan 2022 – Present" value={exp.duration}
                onChange={(e) => onArrayChange("experience", index, "duration", e.target.value)} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Description</label>
              <textarea className="form-textarea" placeholder="Key responsibilities and achievements…"
                value={exp.description}
                onChange={(e) => onArrayChange("experience", index, "description", e.target.value)} />
            </div>
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2 className="form-section-title" style={{ margin: 0 }}>Projects</h2>
          <button type="button" className="btn btn-secondary btn-sm"
            onClick={() => onAdd("projects", emptyProject)}>+ Add</button>
        </div>
        {formData.projects.map((proj, index) => (
          <div key={index} className="dynamic-item">
            <div className="dynamic-item-header">
              <span className="dynamic-item-label">Project {index + 1}</span>
              {formData.projects.length > 1 && (
                <button type="button" className="btn btn-ghost btn-sm"
                  onClick={() => onRemove("projects", index)}>Remove</button>
              )}
            </div>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Project Name</label>
                <input className="form-input" placeholder="E-Commerce Platform" value={proj.name}
                  onChange={(e) => onArrayChange("projects", index, "name", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Link</label>
                <input className="form-input" placeholder="github.com/user/project" value={proj.link}
                  onChange={(e) => onArrayChange("projects", index, "link", e.target.value)} />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Technologies</label>
              <input className="form-input" placeholder="React, Node.js, PostgreSQL" value={proj.technologies}
                onChange={(e) => onArrayChange("projects", index, "technologies", e.target.value)} />
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Description</label>
              <textarea className="form-textarea" placeholder="What you built and the impact…"
                value={proj.description}
                onChange={(e) => onArrayChange("projects", index, "description", e.target.value)} />
            </div>
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2 className="form-section-title" style={{ margin: 0 }}>Education</h2>
          <button type="button" className="btn btn-secondary btn-sm"
            onClick={() => onAdd("education", emptyEducation)}>+ Add</button>
        </div>
        {formData.education.map((edu, index) => (
          <div key={index} className="dynamic-item">
            <div className="dynamic-item-header">
              <span className="dynamic-item-label">Education {index + 1}</span>
              {formData.education.length > 1 && (
                <button type="button" className="btn btn-ghost btn-sm"
                  onClick={() => onRemove("education", index)}>Remove</button>
              )}
            </div>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Institute</label>
                <input className="form-input" placeholder="University of Example" value={edu.institute}
                  onChange={(e) => onArrayChange("education", index, "institute", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Degree</label>
                <input className="form-input" placeholder="B.S. Computer Science" value={edu.degree}
                  onChange={(e) => onArrayChange("education", index, "degree", e.target.value)} />
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Year</label>
              <input className="form-input" placeholder="2020" value={edu.year}
                onChange={(e) => onArrayChange("education", index, "year", e.target.value)} />
            </div>
          </div>
        ))}
      </section>

      <section className="form-section">
        <div className="section-header">
          <h2 className="form-section-title" style={{ margin: 0 }}>Certifications</h2>
          <button type="button" className="btn btn-secondary btn-sm"
            onClick={() => onAdd("certifications", emptyCertification)}>+ Add</button>
        </div>
        {formData.certifications.map((cert, index) => (
          <div key={index} className="dynamic-item">
            <div className="dynamic-item-header">
              <span className="dynamic-item-label">Certification {index + 1}</span>
              {formData.certifications.length > 1 && (
                <button type="button" className="btn btn-ghost btn-sm"
                  onClick={() => onRemove("certifications", index)}>Remove</button>
              )}
            </div>
            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Name</label>
                <input className="form-input" placeholder="AWS Solutions Architect" value={cert.name}
                  onChange={(e) => onArrayChange("certifications", index, "name", e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Issuer</label>
                <input className="form-input" placeholder="Amazon Web Services" value={cert.issuer}
                  onChange={(e) => onArrayChange("certifications", index, "issuer", e.target.value)} />
              </div>
            </div>
            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">Year</label>
              <input className="form-input" placeholder="2023" value={cert.year}
                onChange={(e) => onArrayChange("certifications", index, "year", e.target.value)} />
            </div>
          </div>
        ))}
      </section>
    </>
  );
}

export default ResumeFormFields;
