# AI Resume Analyzer + Job Matching System

Upload a resume, extract skills, compare against a job description, get an
ATS score, see your skill gap, and get ranked job recommendations.

## Architecture

```
resume-analyzer/
├── client/        React (Vite) frontend
├── server/        Node/Express API — auth, resumes, jobs, MongoDB
└── nlp-service/   Python FastAPI — skill extraction, ATS scoring, matching
```

The Express server does auth, storage, and orchestration. It calls the
Python service over HTTP for anything NLP-related, instead of reimplementing
that logic in JS — this keeps the ML/NLP code in the language with the best
libraries for it (spaCy, scikit-learn), and mirrors how this is usually
split in real systems (a JVM/Node API layer + a Python model-serving layer).

```
Browser (React)
     │  REST (JWT auth)
     ▼
Express API  ──────────────►  FastAPI NLP service
     │                              │
     ▼                              ▼
MongoDB (users, resumes, jobs)   spaCy + scikit-learn
```

## Run it locally

You need Node 18+, Python 3.10+, and a running MongoDB (local install or
a free Atlas cluster).

**1. NLP service**
```bash
cd nlp-service
python -m venv venv && source venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

**2. Backend**
```bash
cd server
cp .env.example .env   # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev
```

**3. Frontend**
```bash
cd client
npm install
npm run dev
```

Open `http://localhost:5173`.

## Feature → code map

| Feature                | Where it lives |
|-------------------------|----------------|
| Resume upload (PDF)     | `client/src/components/ResumeUpload.jsx` → `server/.../resume.controller.js` → `nlp-service/main.py:/parse-resume` |
| Skill extraction        | `nlp-service/app/skill_extractor.py` (spaCy PhraseMatcher over `skills_db.py`) |
| Compare with JD         | `client/src/components/JobDescriptionInput.jsx` → `nlp-service/main.py:/analyze` |
| ATS score                | `nlp-service/app/ats_scorer.py`, visualized by `client/src/components/ATSGauge.jsx` |
| Skill gap analysis      | `nlp-service/app/job_matcher.py:skill_gap_analysis`, shown by `SkillGapAnalysis.jsx` |
| Recommended jobs        | `nlp-service/main.py:/recommend-jobs`, shown by `RecommendedJobs.jsx` |

## Suggested build order (if you're learning from this)

1. Get the **nlp-service** running standalone and test `/parse-resume` and
   `/analyze` via the auto-generated docs at `/docs`. This is the core
   "AI" logic and easiest to test in isolation.
2. Wire up the **server**: auth first (register/login), then resume upload
   calling the NLP service, then job CRUD.
3. Build the **client** screen by screen: auth pages → dashboard/upload →
   resume detail page with the gauge, JD input, and skill gap.
4. Seed a few `Job` documents (via `POST /api/jobs`) so `/recommend-jobs`
   has something to rank.

## Where to take it further

- Swap the TF-IDF matcher for sentence-transformer embeddings for
  better semantic matching (the "Stronger NLP" option you didn't pick —
  worth trying once the basic pipeline works).
- Add resume version history / side-by-side diffing of ATS scores.
- Add a "tailor my resume" feature that suggests rewording bullet points
  toward missing JD keywords.
- Deploy: Vercel/Netlify for the client, Render/Railway for the Express
  API and the FastAPI service, MongoDB Atlas for the database.
