"""
Produces an ATS (Applicant Tracking System) friendliness score.

Real ATS software scores on things like: keyword match against the JD,
presence of standard section headings, contact info parseability, and
absence of tables/images/columns that break text extraction. We can't
inspect the original file layout here (we only have extracted text), so
we approximate the "avoid parsing traps" checks with text-based heuristics,
and weight keyword match against the JD the heaviest since that's what
most real ATS platforms optimize for.
"""
from app.job_matcher import compute_similarity, skill_gap_analysis
from app.resume_parser import has_contact_info, detected_sections

WEIGHTS = {
    "keyword_match": 0.45,
    "skill_coverage": 0.25,
    "sections": 0.15,
    "contact_info": 0.10,
    "length": 0.05,
}


def score_length(text: str) -> float:
    words = len(text.split())
    # Sweet spot ~ 350-900 words for a 1-2 page resume
    if 350 <= words <= 900:
        return 100.0
    if words < 350:
        return max(0.0, (words / 350) * 100)
    # too long
    return max(0.0, 100 - (words - 900) / 20)


def compute_ats_score(resume_text: str, jd_text: str | None):
    sections_found = detected_sections(resume_text)
    section_score = min(100.0, (len(sections_found) / 5) * 100)
    contact_score = 100.0 if has_contact_info(resume_text) else 0.0
    length_score = score_length(resume_text)

    if jd_text:
        keyword_score = compute_similarity(resume_text, jd_text)
        gap = skill_gap_analysis(resume_text, jd_text)
        coverage_score = gap["coverage_percent"]
    else:
        keyword_score = None
        coverage_score = None
        gap = None

    if jd_text:
        overall = (
            WEIGHTS["keyword_match"] * keyword_score
            + WEIGHTS["skill_coverage"] * coverage_score
            + WEIGHTS["sections"] * section_score
            + WEIGHTS["contact_info"] * contact_score
            + WEIGHTS["length"] * length_score
        )
    else:
        # no JD supplied: score general resume health only
        redistributed = WEIGHTS["sections"] + WEIGHTS["contact_info"] + WEIGHTS["length"]
        overall = (
            (WEIGHTS["sections"] / redistributed) * section_score
            + (WEIGHTS["contact_info"] / redistributed) * contact_score
            + (WEIGHTS["length"] / redistributed) * length_score
        )

    return {
        "overall_score": round(overall, 1),
        "breakdown": {
            "keyword_match": keyword_score,
            "skill_coverage": coverage_score,
            "section_completeness": round(section_score, 1),
            "contact_info": contact_score,
            "length": round(length_score, 1),
        },
        "sections_found": sections_found,
        "skill_gap": gap,
    }
