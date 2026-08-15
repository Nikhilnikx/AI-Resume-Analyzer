import Resume from "../models/Resume.js";
import Job from "../models/Job.js";
import { parseResume, analyzeResume, recommendJobs } from "../services/nlpClient.js";

/** POST /api/resumes/upload — parse a resume file and store it against the user. */
export async function uploadResume(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No file uploaded. Attach a PDF/DOCX/TXT as 'resume'." });
    }

    const parsed = await parseResume(req.file.buffer, req.file.originalname);

    // Run a baseline ATS health check with no JD yet, so the user gets
    // a score immediately after upload.
    const baseline = await analyzeResume(parsed.text, null);

    const resume = await Resume.create({
      user: req.userId,
      filename: parsed.filename,
      rawText: parsed.text,
      skills: parsed.skills,
      wordCount: parsed.word_count,
      baseAtsScore: baseline.ats_score.overall_score,
    });

    res.status(201).json({
      resumeId: resume._id,
      filename: resume.filename,
      wordCount: resume.wordCount,
      skills: resume.skills,
      baseAtsScore: resume.baseAtsScore,
      atsBreakdown: baseline.ats_score.breakdown,
    });
  } catch (err) {
    const status = err.response?.status || 500;
    const message = err.response?.data?.detail || err.message;
    res.status(status).json({ message: "Resume upload/parsing failed", error: message });
  }
}

/** POST /api/resumes/:id/analyze — compare a stored resume against a job description. */
export async function analyzeAgainstJob(req, res) {
  try {
    const { jobDescription } = req.body;
    if (!jobDescription || jobDescription.trim().length < 20) {
      return res.status(400).json({ message: "Paste a fuller job description to analyze against." });
    }

    const resume = await Resume.findOne({ _id: req.params.id, user: req.userId });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    const result = await analyzeResume(resume.rawText, jobDescription);

    resume.analyses.push({
      jobDescription,
      matchScore: result.match_score,
      atsScore: result.ats_score.overall_score,
      atsBreakdown: result.ats_score.breakdown,
      matchedSkills: result.skill_gap.matched_skills,
      missingSkills: result.skill_gap.missing_skills,
    });
    await resume.save();

    res.json({
      matchScore: result.match_score,
      atsScore: result.ats_score.overall_score,
      atsBreakdown: result.ats_score.breakdown,
      skillGap: result.skill_gap,
      jdSkills: result.jd_skills,
    });
  } catch (err) {
    const status = err.response?.status || 500;
    const message = err.response?.data?.detail || err.message;
    res.status(status).json({ message: "Analysis failed", error: message });
  }
}

/** GET /api/resumes — list the current user's uploaded resumes. */
export async function listResumes(req, res) {
  const resumes = await Resume.find({ user: req.userId })
    .select("filename wordCount baseAtsScore createdAt")
    .sort({ createdAt: -1 });
  res.json(resumes);
}

/** GET /api/resumes/:id — fetch a single resume with full analysis history. */
export async function getResume(req, res) {
  const resume = await Resume.findOne({ _id: req.params.id, user: req.userId });
  if (!resume) return res.status(404).json({ message: "Resume not found" });
  res.json(resume);
}

/** GET /api/resumes/:id/recommendations — rank stored job postings against this resume. */
export async function getRecommendations(req, res) {
  try {
    const resume = await Resume.findOne({ _id: req.params.id, user: req.userId });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    const jobs = await Job.find().limit(50);
    if (jobs.length === 0) {
      return res.json({ recommendations: [] });
    }

    const recommendations = await recommendJobs(resume.rawText, jobs, 5);
    res.json({ recommendations });
  } catch (err) {
    const status = err.response?.status || 500;
    const message = err.response?.data?.detail || err.message;
    res.status(status).json({ message: "Recommendation failed", error: message });
  }
}
