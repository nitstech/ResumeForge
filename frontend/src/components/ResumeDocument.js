import React from "react";
import "./ResumeDocument.css";

function ResumeDocument({ resume, template = "classic" }) {
  if (!resume) return null;

  const skills = resume.skills || [];
  const experience = resume.experience || [];
  const education = resume.education || [];
  const projects = resume.projects || [];
  const certifications = resume.certifications || [];
  const social = resume.socialLinks || {};

  const socialItems = [
    social.linkedin && { label: "LinkedIn", value: social.linkedin },
    social.github && { label: "GitHub", value: social.github },
    social.portfolio && { label: "Portfolio", value: social.portfolio },
    social.twitter && { label: "Twitter", value: social.twitter },
  ].filter(Boolean);

  const contactItems = [
    resume.email,
    resume.phone,
    resume.location,
  ].filter(Boolean);

  if (template === "modern") {
    return (
      <div className="rd rd-modern resume-paper">
        <div className="rd-modern-sidebar">
          <h1 className="rd-modern-name">{resume.fullName}</h1>
          {resume.targetRole && (
            <p className="rd-modern-role">{resume.targetRole}</p>
          )}

          {contactItems.length > 0 && (
            <section className="rd-sidebar-section">
              <h3>Contact</h3>
              {contactItems.map((item, i) => (
                <p key={i} className="rd-sidebar-text">{item}</p>
              ))}
            </section>
          )}

          {socialItems.length > 0 && (
            <section className="rd-sidebar-section">
              <h3>Links</h3>
              {socialItems.map((s, i) => (
                <p key={i} className="rd-sidebar-text">{s.label}: {s.value}</p>
              ))}
            </section>
          )}

          {skills.length > 0 && (
            <section className="rd-sidebar-section">
              <h3>Skills</h3>
              <div className="rd-modern-skills">
                {skills.map((skill, i) => (
                  <span key={i} className="rd-modern-skill">{skill}</span>
                ))}
              </div>
            </section>
          )}

          {certifications.length > 0 && (
            <section className="rd-sidebar-section">
              <h3>Certifications</h3>
              {certifications.map((cert, i) => (
                <div key={i} className="rd-sidebar-cert">
                  <strong>{cert.name}</strong>
                  <span>{cert.issuer}{cert.year ? ` · ${cert.year}` : ""}</span>
                </div>
              ))}
            </section>
          )}
        </div>

        <div className="rd-modern-main">
          {resume.summary && (
            <section className="rd-section">
              <h2 className="rd-section-title">Summary</h2>
              <p className="rd-body">{resume.summary}</p>
            </section>
          )}

          {experience.length > 0 && (
            <section className="rd-section">
              <h2 className="rd-section-title">Experience</h2>
              {experience.map((exp, i) => (
                <div key={i} className="rd-entry">
                  <div className="rd-entry-head">
                    <strong>{exp.role}</strong>
                    <span className="rd-date">{exp.duration}</span>
                  </div>
                  <p className="rd-company">{exp.company}</p>
                  {exp.description && <p className="rd-body">{exp.description}</p>}
                </div>
              ))}
            </section>
          )}

          {projects.length > 0 && (
            <section className="rd-section">
              <h2 className="rd-section-title">Projects</h2>
              {projects.map((proj, i) => (
                <div key={i} className="rd-entry">
                  <div className="rd-entry-head">
                    <strong>{proj.name}</strong>
                    {proj.link && <span className="rd-link">{proj.link}</span>}
                  </div>
                  {proj.technologies && (
                    <p className="rd-tech">{proj.technologies}</p>
                  )}
                  {proj.description && <p className="rd-body">{proj.description}</p>}
                </div>
              ))}
            </section>
          )}

          {education.length > 0 && (
            <section className="rd-section">
              <h2 className="rd-section-title">Education</h2>
              {education.map((edu, i) => (
                <div key={i} className="rd-entry">
                  <div className="rd-entry-head">
                    <strong>{edu.degree}</strong>
                    <span className="rd-date">{edu.year}</span>
                  </div>
                  <p className="rd-company">{edu.institute}</p>
                </div>
              ))}
            </section>
          )}
        </div>
      </div>
    );
  }

  if (template === "minimal") {
    return (
      <div className="rd rd-minimal resume-paper">
        <header className="rd-minimal-header">
          <h1>{resume.fullName}</h1>
          {resume.targetRole && <p className="rd-minimal-role">{resume.targetRole}</p>}
          <div className="rd-minimal-contact">
            {contactItems.join("  ·  ")}
          </div>
          {socialItems.length > 0 && (
            <div className="rd-minimal-social">
              {socialItems.map((s, i) => (
                <span key={i}>{s.value}</span>
              ))}
            </div>
          )}
        </header>

        {resume.summary && (
          <section className="rd-minimal-section">
            <p className="rd-minimal-summary">{resume.summary}</p>
          </section>
        )}

        {skills.length > 0 && (
          <section className="rd-minimal-section">
            <h2>Skills</h2>
            <p>{skills.join(" · ")}</p>
          </section>
        )}

        {experience.length > 0 && (
          <section className="rd-minimal-section">
            <h2>Experience</h2>
            {experience.map((exp, i) => (
              <div key={i} className="rd-minimal-entry">
                <div className="rd-minimal-entry-top">
                  <span><strong>{exp.role}</strong>, {exp.company}</span>
                  <span>{exp.duration}</span>
                </div>
                {exp.description && <p>{exp.description}</p>}
              </div>
            ))}
          </section>
        )}

        {projects.length > 0 && (
          <section className="rd-minimal-section">
            <h2>Projects</h2>
            {projects.map((proj, i) => (
              <div key={i} className="rd-minimal-entry">
                <div className="rd-minimal-entry-top">
                  <span><strong>{proj.name}</strong></span>
                  {proj.link && <span>{proj.link}</span>}
                </div>
                {proj.description && <p>{proj.description}</p>}
              </div>
            ))}
          </section>
        )}

        {education.length > 0 && (
          <section className="rd-minimal-section">
            <h2>Education</h2>
            {education.map((edu, i) => (
              <div key={i} className="rd-minimal-entry">
                <div className="rd-minimal-entry-top">
                  <span><strong>{edu.degree}</strong>, {edu.institute}</span>
                  <span>{edu.year}</span>
                </div>
              </div>
            ))}
          </section>
        )}

        {certifications.length > 0 && (
          <section className="rd-minimal-section">
            <h2>Certifications</h2>
            {certifications.map((cert, i) => (
              <p key={i}>{cert.name} — {cert.issuer} ({cert.year})</p>
            ))}
          </section>
        )}
      </div>
    );
  }

  // Classic (default)
  return (
    <div className="rd rd-classic resume-paper">
      <header className="rd-classic-header">
        <h1 className="rd-classic-name">{resume.fullName}</h1>
        {resume.targetRole && (
          <p className="rd-classic-role">{resume.targetRole}</p>
        )}
        <div className="rd-classic-contact">
          {contactItems.map((item, i) => (
            <span key={i}>{item}</span>
          ))}
        </div>
        {socialItems.length > 0 && (
          <div className="rd-classic-social">
            {socialItems.map((s, i) => (
              <span key={i}>{s.label}: {s.value}</span>
            ))}
          </div>
        )}
      </header>

      {resume.summary && (
        <section className="rd-section">
          <h2 className="rd-section-title">Summary</h2>
          <p className="rd-body">{resume.summary}</p>
        </section>
      )}

      {skills.length > 0 && (
        <section className="rd-section">
          <h2 className="rd-section-title">Skills</h2>
          <div className="rd-classic-skills">
            {skills.map((skill, i) => (
              <span key={i} className="rd-classic-skill">{skill}</span>
            ))}
          </div>
        </section>
      )}

      {experience.length > 0 && (
        <section className="rd-section">
          <h2 className="rd-section-title">Experience</h2>
          {experience.map((exp, i) => (
            <div key={i} className="rd-entry">
              <div className="rd-entry-head">
                <div>
                  <strong>{exp.role}</strong>
                  {exp.company && <span className="rd-company-inline"> · {exp.company}</span>}
                </div>
                <span className="rd-date">{exp.duration}</span>
              </div>
              {exp.description && <p className="rd-body">{exp.description}</p>}
            </div>
          ))}
        </section>
      )}

      {projects.length > 0 && (
        <section className="rd-section">
          <h2 className="rd-section-title">Projects</h2>
          {projects.map((proj, i) => (
            <div key={i} className="rd-entry">
              <div className="rd-entry-head">
                <strong>{proj.name}</strong>
                {proj.link && <span className="rd-link">{proj.link}</span>}
              </div>
              {proj.technologies && <p className="rd-tech">{proj.technologies}</p>}
              {proj.description && <p className="rd-body">{proj.description}</p>}
            </div>
          ))}
        </section>
      )}

      {education.length > 0 && (
        <section className="rd-section">
          <h2 className="rd-section-title">Education</h2>
          {education.map((edu, i) => (
            <div key={i} className="rd-entry">
              <div className="rd-entry-head">
                <div>
                  <strong>{edu.degree}</strong>
                  {edu.institute && <span className="rd-company-inline"> · {edu.institute}</span>}
                </div>
                <span className="rd-date">{edu.year}</span>
              </div>
            </div>
          ))}
        </section>
      )}

      {certifications.length > 0 && (
        <section className="rd-section">
          <h2 className="rd-section-title">Certifications</h2>
          {certifications.map((cert, i) => (
            <div key={i} className="rd-entry">
              <strong>{cert.name}</strong>
              <span className="rd-company-inline"> · {cert.issuer}</span>
              {cert.year && <span className="rd-date"> ({cert.year})</span>}
            </div>
          ))}
        </section>
      )}
    </div>
  );
}

export default ResumeDocument;
