import mongoose from "mongoose";

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String },
    location: { type: String },
    summary: { type: String },
    targetRole: { type: String },
    template: { type: String, default: "classic" },

    socialLinks: {
      linkedin: String,
      github: String,
      portfolio: String,
      twitter: String
    },

    skills: [String],

    experience: [
      {
        company: String,
        role: String,
        duration: String,
        description: String
      }
    ],

    education: [
      {
        institute: String,
        degree: String,
        year: String
      }
    ],

    projects: [
      {
        name: String,
        description: String,
        technologies: String,
        link: String
      }
    ],

    certifications: [
      {
        name: String,
        issuer: String,
        year: String
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
