# NLP Service (FastAPI + Python)

Handles the "AI" part of the app: resume text extraction, skill extraction
(spaCy PhraseMatcher), ATS scoring, and resume-vs-job-description matching
(TF-IDF + cosine similarity).

## Setup

```bash
cd nlp-service
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Service runs at `http://localhost:8000`. Interactive docs at
`http://localhost:8000/docs`.

## Endpoints

| Method | Path              | Purpose                                              |
|--------|-------------------|-------------------------------------------------------|
| GET    | `/health`         | Liveness check                                        |
| POST   | `/parse-resume`   | Upload a PDF/DOCX/TXT, get back text + extracted skills |
| POST   | `/analyze`        | Given resume text (+ optional JD), get ATS score, skill list, match score, skill gap |
| POST   | `/recommend-jobs` | Given resume text + a list of job postings, get them ranked by match score |

## Design notes

- **Skill extraction** uses spaCy's `PhraseMatcher` against a curated
  taxonomy (`app/skills_db.py`) rather than a trained NER model — skills
  are a mostly-closed vocabulary, so phrase matching gets strong recall
  with zero training data and near-instant inference. Extend the
  taxonomy by editing `skills_db.py`.
- **Matching** uses TF-IDF + cosine similarity rather than raw keyword
  overlap, so terms that are distinctive to the JD (vs. generic filler
  words) carry more weight in the score.
- **ATS score** is a weighted blend of JD keyword match, skill coverage,
  section completeness, contact-info presence, and resume length — see
  `app/ats_scorer.py` for the exact weights and rationale.
