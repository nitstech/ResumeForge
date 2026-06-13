export const TEMPLATES = [
  { id: "classic", label: "Classic", desc: "Traditional serif layout" },
  { id: "modern", label: "Modern", desc: "Two-column with sidebar" },
  { id: "minimal", label: "Minimal", desc: "Clean sans-serif style" },
];

export const emptyExperience = { company: "", role: "", duration: "", description: "" };
export const emptyEducation = { institute: "", degree: "", year: "" };
export const emptyProject = { name: "", description: "", technologies: "", link: "" };
export const emptyCertification = { name: "", issuer: "", year: "" };

export const initialFormData = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  summary: "",
  targetRole: "",
  template: "classic",
  skills: "",
  socialLinks: { linkedin: "", github: "", portfolio: "", twitter: "" },
  experience: [{ ...emptyExperience }],
  education: [{ ...emptyEducation }],
  projects: [{ ...emptyProject }],
  certifications: [{ ...emptyCertification }],
};

export function parseResumeToForm(data) {
  if (!data) return { ...initialFormData };

  return {
    fullName: data.fullName || "",
    email: data.email || "",
    phone: data.phone || "",
    location: data.location || "",
    summary: data.summary || "",
    targetRole: data.targetRole || "",
    template: data.template || "classic",
    skills: data.skills?.join(", ") || "",
    socialLinks: {
      linkedin: data.socialLinks?.linkedin || "",
      github: data.socialLinks?.github || "",
      portfolio: data.socialLinks?.portfolio || "",
      twitter: data.socialLinks?.twitter || "",
    },
    experience: data.experience?.length ? data.experience : [{ ...emptyExperience }],
    education: data.education?.length ? data.education : [{ ...emptyEducation }],
    projects: data.projects?.length ? data.projects : [{ ...emptyProject }],
    certifications: data.certifications?.length
      ? data.certifications
      : [{ ...emptyCertification }],
  };
}

export function buildResumePayload(formData) {
  return {
    fullName: formData.fullName,
    email: formData.email,
    phone: formData.phone,
    location: formData.location,
    summary: formData.summary,
    targetRole: formData.targetRole,
    template: formData.template,
    socialLinks: formData.socialLinks,
    skills: formData.skills
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
    experience: formData.experience.filter(
      (exp) => exp.company || exp.role || exp.duration || exp.description
    ),
    education: formData.education.filter(
      (edu) => edu.institute || edu.degree || edu.year
    ),
    projects: formData.projects.filter(
      (p) => p.name || p.description || p.technologies || p.link
    ),
    certifications: formData.certifications.filter(
      (c) => c.name || c.issuer || c.year
    ),
  };
}

export function formDataToPreview(formData) {
  return buildResumePayload(formData);
}

const ACTION_VERBS = [
  "led", "built", "developed", "designed", "implemented", "managed",
  "created", "improved", "increased", "reduced", "achieved", "delivered",
  "optimized", "automated", "collaborated", "spearheaded", "launched",
];

export function calculateATSScore(resume) {
  if (!resume) {
    return { score: 0, grade: "F", tips: [{ type: "error", text: "No resume found. Create one to get started." }] };
  }

  let score = 0;
  const tips = [];

  const checks = [
    {
      points: 10,
      pass: !!resume.fullName?.trim(),
      tip: { type: "error", text: "Add your full name — recruiters need to identify you." },
    },
    {
      points: 10,
      pass: !!resume.email?.trim(),
      tip: { type: "error", text: "Include a professional email address." },
    },
    {
      points: 5,
      pass: !!resume.phone?.trim(),
      tip: { type: "warn", text: "Add a phone number for easier recruiter contact." },
    },
    {
      points: 5,
      pass: !!resume.location?.trim(),
      tip: { type: "warn", text: "Add your city/location — many ATS filters by geography." },
    },
    {
      points: 15,
      pass: resume.summary?.trim().length >= 80,
      tip: { type: "warn", text: "Write a summary of at least 80 characters describing your value." },
    },
    {
      points: 10,
      pass: (resume.skills?.length || 0) >= 5,
      tip: { type: "warn", text: "List at least 5 skills — ATS systems match on keywords." },
    },
    {
      points: 15,
      pass: resume.experience?.some((e) => e.role && e.description?.trim().length >= 40),
      tip: { type: "error", text: "Add work experience with detailed descriptions (40+ chars)." },
    },
    {
      points: 10,
      pass: resume.education?.some((e) => e.degree && e.institute),
      tip: { type: "warn", text: "Include at least one education entry with degree and institute." },
    },
    {
      points: 5,
      pass: resume.projects?.length >= 1,
      tip: { type: "info", text: "Add projects to showcase practical skills beyond work history." },
    },
    {
      points: 5,
      pass: resume.certifications?.length >= 1,
      tip: { type: "info", text: "Certifications boost credibility for specialized roles." },
    },
    {
      points: 5,
      pass: Object.values(resume.socialLinks || {}).some((v) => v?.trim()),
      tip: { type: "info", text: "Add LinkedIn or GitHub links — recruiters often check profiles." },
    },
    {
      points: 5,
      pass: !!resume.targetRole?.trim(),
      tip: { type: "info", text: "Set a target role to tailor your resume messaging." },
    },
  ];

  checks.forEach(({ points, pass, tip }) => {
    if (pass) score += points;
    else tips.push(tip);
  });

  const allDescriptions = (resume.experience || [])
    .map((e) => e.description?.toLowerCase() || "")
    .join(" ");
  const hasActionVerbs = ACTION_VERBS.some((v) => allDescriptions.includes(v));
  if (hasActionVerbs) {
    score += 5;
  } else if (resume.experience?.length) {
    tips.push({
      type: "warn",
      text: 'Use action verbs (e.g. "Built", "Led", "Optimized") in experience descriptions.',
    });
  }

  score = Math.min(100, score);

  let grade = "F";
  if (score >= 90) grade = "A+";
  else if (score >= 80) grade = "A";
  else if (score >= 70) grade = "B";
  else if (score >= 60) grade = "C";
  else if (score >= 50) grade = "D";

  const strengths = [];
  if (resume.skills?.length >= 8) strengths.push("Strong skill keyword coverage");
  if (resume.summary?.length >= 120) strengths.push("Detailed professional summary");
  if (resume.projects?.length >= 2) strengths.push("Multiple projects demonstrate breadth");
  if (hasActionVerbs) strengths.push("Action-oriented experience descriptions");

  return { score, grade, tips, strengths };
}

export function exportResumeJSON(resume) {
  const blob = new Blob([JSON.stringify(resume, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${resume.fullName?.replace(/\s+/g, "_") || "resume"}_backup.json`;
  a.click();
  URL.revokeObjectURL(url);
}
