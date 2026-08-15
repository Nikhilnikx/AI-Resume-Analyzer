"""
Extracts raw text from an uploaded resume file (PDF or DOCX).
"""
import io
import pdfplumber
from docx import Document


def extract_text_from_pdf(file_bytes: bytes) -> str:
    text_parts = []
    with pdfplumber.open(io.BytesIO(file_bytes)) as pdf:
        for page in pdf.pages:
            page_text = page.extract_text() or ""
            text_parts.append(page_text)
    return "\n".join(text_parts)


def extract_text_from_docx(file_bytes: bytes) -> str:
    doc = Document(io.BytesIO(file_bytes))
    return "\n".join(p.text for p in doc.paragraphs)


def extract_text(filename: str, file_bytes: bytes) -> str:
    lower = filename.lower()
    if lower.endswith(".pdf"):
        return extract_text_from_pdf(file_bytes)
    if lower.endswith(".docx"):
        return extract_text_from_docx(file_bytes)
    if lower.endswith(".txt"):
        return file_bytes.decode("utf-8", errors="ignore")
    raise ValueError("Unsupported file type. Please upload a PDF, DOCX, or TXT resume.")


# --- Lightweight structural checks, used by the ATS scorer -----------------

def has_contact_info(text: str) -> bool:
    import re
    email = re.search(r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}", text)
    phone = re.search(r"(\+?\d[\d\-\s()]{8,}\d)", text)
    return bool(email or phone)


SECTION_HEADINGS = [
    "experience", "work experience", "education", "skills",
    "projects", "summary", "objective", "certifications",
]


def detected_sections(text: str):
    lower = text.lower()
    return [h for h in SECTION_HEADINGS if h in lower]
