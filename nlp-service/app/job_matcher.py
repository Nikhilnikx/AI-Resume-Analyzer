"""
Improved ATS Job Matching Engine

Uses:
- Skill based matching
- TF-IDF semantic similarity
- Weighted final score
"""

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from app.skill_extractor import extract_skills


def compute_text_similarity(resume_text, jd_text):

    vectorizer = TfidfVectorizer(
        stop_words="english"
    )

    tfidf = vectorizer.fit_transform(
        [
            resume_text.lower(),
            jd_text.lower()
        ]
    )

    score = cosine_similarity(
        tfidf[0:1],
        tfidf[1:2]
    )[0][0]

    return round(float(score) * 100, 1)



def get_skill_sets(resume_text, jd_text):

    resume_skills = {
        s["skill"].lower()
        for s in extract_skills(resume_text)
    }

    jd_skills = {
        s["skill"].lower()
        for s in extract_skills(jd_text)
    }

    return resume_skills, jd_skills



def compute_similarity(resume_text, jd_text):

    resume_skills, jd_skills = get_skill_sets(
        resume_text,
        jd_text
    )


    if jd_skills:

        matched = resume_skills.intersection(
            jd_skills
        )

        skill_score = (
            len(matched)
            /
            len(jd_skills)
        ) * 100

    else:
        skill_score = 0


    text_score = compute_text_similarity(
        resume_text,
        jd_text
    )


    # ATS weighting
    final_score = (
        skill_score * 0.85
        +
        text_score * 0.15
    )


    return round(final_score,1)



def skill_gap_analysis(resume_text, jd_text):

    resume_skills, jd_skills = get_skill_sets(
        resume_text,
        jd_text
    )


    matched = sorted(
        list(resume_skills & jd_skills)
    )


    missing = sorted(
        list(jd_skills - resume_skills)
    )


    extra = sorted(
        list(resume_skills - jd_skills)
    )


    coverage = 0

    if jd_skills:
        coverage = round(
            len(matched)
            /
            len(jd_skills)
            *
            100,
            1
        )


    return {

        "matched_skills": matched,

        "missing_skills": missing,

        "extra_skills": extra,

        "jd_skill_count": len(jd_skills),

        "coverage_percent": coverage


}
