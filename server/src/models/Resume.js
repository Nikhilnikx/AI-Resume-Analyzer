import mongoose from "mongoose";

const skillSchema = new mongoose.Schema(
  {
    skill: String,
    category: String,
    mentions: Number,
  },
  { _id: false }
);

const analysisSchema = new mongoose.Schema(
  {
    jobDescription: String,
    matchScore: Number,
    atsScore: Number,
    atsBreakdown: mongoose.Schema.Types.Mixed,
    matchedSkills: [String],
    missingSkills: [String],
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    filename: String,
    rawText: String,
    skills: [skillSchema],
    wordCount: Number,
    baseAtsScore: Number, // ATS health score with no JD supplied
    analyses: [analysisSchema], // history of resume-vs-JD comparisons
  },
  { timestamps: true }
);

export default mongoose.model("Resume", resumeSchema);
