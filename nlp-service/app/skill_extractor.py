"""
Extracts skills from free text using spaCy's PhraseMatcher against a
curated taxonomy. PhraseMatcher is used instead of a trained NER model
because skills are a closed(ish), known vocabulary — matching is faster,
needs no training data, and is easy to extend by editing skills_db.py.
"""
import spacy
from spacy.matcher import PhraseMatcher
from app.skills_db import all_skills, skill_category

_nlp = None
_matcher = None


def _get_nlp():
    global _nlp, _matcher
    if _nlp is None:
        # blank English pipeline is enough: we only need the tokenizer,
        # PhraseMatcher does the heavy lifting.
        _nlp = spacy.blank("en")
        _matcher = PhraseMatcher(_nlp.vocab, attr="LOWER")
        patterns = [_nlp.make_doc(skill) for skill in all_skills()]
        _matcher.add("SKILLS", patterns)
    return _nlp, _matcher


def extract_skills(text: str):
    nlp, matcher = _get_nlp()
    doc = nlp(text)
    matches = matcher(doc)

    found = {}
    for match_id, start, end in matches:
        span_text = doc[start:end].text.lower()
        found[span_text] = found.get(span_text, 0) + 1

    results = []
    for skill, count in found.items():
        results.append({
            "skill": skill,
            "category": skill_category(skill),
            "mentions": count,
        })

    results.sort(key=lambda s: (-s["mentions"], s["skill"]))
    return results
