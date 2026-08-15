from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List

from app.resume_parser import extract_text
from app.skill_extractor import extract_skills
from app.ats_scorer import compute_ats_score
from app.job_matcher import compute_similarity, skill_gap_analysis

app = FastAPI(
    title="Resume Analyzer NLP Service",
    description="Skill extraction, ATS scoring, and resume/JD matching",
    version="1.0.0",
)

# The Node/Express server is the only expected caller in production;
# left open here for local dev convenience.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/parse-resume")
async def parse_resume(file: UploadFile = File(...)):
    """Extract raw text + detected skills from an uploaded resume file."""
    file_bytes = await file.read()
    try:
        text = extract_text(file.filename, file_bytes)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))

    if not text.strip():
        raise HTTPException(
            status_code=422,
            detail="Couldn't extract any text. The PDF may be a scanned image without a text layer.",
        )

    skills = extract_skills(text)
    return {
        "filename": file.filename,
        "text": text,
        "skills": skills,
        "word_count": len(text.split()),
    }


class AnalyzeRequest(BaseModel):
    resume_text: str
    job_description: Optional[str] = None


@app.post("/analyze")
def analyze(payload: AnalyzeRequest):
    """
    Full analysis: ATS score, skill extraction, and (if a JD is given)
    skill-gap analysis + match score.
    """
    resume_skills = extract_skills(payload.resume_text)
    ats = compute_ats_score(payload.resume_text, payload.job_description)

    response = {
        "resume_skills": resume_skills,
        "ats_score": ats,
    }

    if payload.job_description:
        response["match_score"] = compute_similarity(payload.resume_text, payload.job_description)
        response["skill_gap"] = skill_gap_analysis(payload.resume_text, payload.job_description)
        response["jd_skills"] = extract_skills(payload.job_description)

    return response


class JobPosting(BaseModel):
    id: str
    title: str
    description: str


class RecommendRequest(BaseModel):
    resume_text: str
    jobs: List[JobPosting]
    top_n: int = 5


@app.post("/recommend-jobs")
def recommend_jobs(payload: RecommendRequest):
    """
    Ranks a list of job postings (fetched by the Node backend from the
    jobs collection) by similarity to the resume text.
    """
    scored = []
    for job in payload.jobs:
        score = compute_similarity(payload.resume_text, job.description)
        gap = skill_gap_analysis(payload.resume_text, job.description)
        scored.append({
            "job_id": job.id,
            "title": job.title,
            "match_score": score,
            "matched_skills": gap["matched_skills"],
            "missing_skills": gap["missing_skills"],
        })

    scored.sort(key=lambda j: j["match_score"], reverse=True)
    return {"recommendations": scored[: payload.top_n]}
