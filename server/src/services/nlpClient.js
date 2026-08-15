import axios from "axios";
import FormData from "form-data";

const NLP_URL = process.env.NLP_SERVICE_URL || "http://localhost:8000";

const client = axios.create({ baseURL: NLP_URL, timeout: 30000 });

/** Sends a resume file buffer to the NLP service for text + skill extraction. */
export async function parseResume(fileBuffer, filename) {
  const form = new FormData();
  form.append("file", fileBuffer, filename);

  const { data } = await client.post("/parse-resume", form, {
    headers: form.getHeaders(),
  });
  return data; // { filename, text, skills, word_count }
}

/** Runs ATS scoring + optional JD matching on already-extracted resume text. */
export async function analyzeResume(resumeText, jobDescription) {
  const { data } = await client.post("/analyze", {
    resume_text: resumeText,
    job_description: jobDescription || null,
  });
  return data; // { resume_skills, ats_score, match_score?, skill_gap?, jd_skills? }
}

/** Ranks a list of job postings against resume text. */
export async function recommendJobs(resumeText, jobs, topN = 5) {
  const { data } = await client.post("/recommend-jobs", {
    resume_text: resumeText,
    jobs: jobs.map((j) => ({ id: j._id.toString(), title: j.title, description: j.description })),
    top_n: topN,
  });
  return data.recommendations;
}
