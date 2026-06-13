import express from "express";
import Resume from "../models/Resume.js";
import authMiddleware from "../middleware/auth.js";

const router = express.Router();

/**
 * CREATE or UPDATE Resume
 */
router.post("/", authMiddleware, async (req, res) => {
  try {
    const resume = await Resume.findOneAndUpdate(
      { user: req.user.id },
      { ...req.body, user: req.user.id },
      { new: true, upsert: true }
    );

    res.json({
      msg: "Resume saved successfully",
      resume
    });
  }
  catch (error) {
  console.error("Resume error:", error);
  res.status(500).json({ msg: error.message });
}

});

/**
 * GET My Resume
 */
router.get("/", authMiddleware, async (req, res) => {
  try {
    const resume = await Resume.findOne({ user: req.user.id });

    if (!resume) {
      return res.status(404).json({ msg: "Resume not found" });
    }

    res.json(resume);
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
});

/**
 * DELETE Resume
 */
router.delete("/", authMiddleware, async (req, res) => {
  try {
    await Resume.findOneAndDelete({ user: req.user.id });
    res.json({ msg: "Resume deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Server error" });
  }
});

export default router;
