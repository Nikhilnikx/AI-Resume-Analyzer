import axios from "axios";
import Job from "../models/Job.js";

const JSEARCH_URL = "https://jsearch.p.rapidapi.com/search";

export async function fetchAndStoreJobs(query = "software engineer") {
  const response = await axios.get(JSEARCH_URL, {
    params: {
      query,
      page: "1",
      num_pages: "1",
    },
    headers: {
      "X-RapidAPI-Key": process.env.RAPIDAPI_KEY,
      "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
    },
  });

  const jobs = response.data.data;

  const savedJobs = [];

  for (const job of jobs) {
    const exists = await Job.findOne({
      externalId: job.job_id,
    });

    if (!exists) {
      const saved = await Job.create({
        externalId: job.job_id,
        title: job.job_title,
        company: job.employer_name,
        location: job.job_city || "Remote",
        description: job.job_description,
        requiredSkills: [],
        applyUrl: job.job_apply_link,
        source: "JSearch",
      });

      savedJobs.push(saved);
    }
  }

  return savedJobs;
}
