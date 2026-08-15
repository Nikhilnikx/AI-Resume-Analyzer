"""
Curated skills taxonomy used for phrase-matching skill extraction.

In a real production system you'd pull this from a maintained source
(ESCO, LinkedIn Skills Graph, O*NET, etc.) or grow it from a labeled
dataset. For this project a static, categorized list is enough to get
strong recall on tech-role resumes while staying fast and dependency-light.
"""

SKILLS_TAXONOMY = {
    "languages": [
        "python", "javascript", "typescript", "java", "c++", "c#", "go", "golang",
        "rust", "ruby", "php", "kotlin", "swift", "scala", "r", "matlab", "sql",
        "html", "css", "bash", "shell scripting", "dart",
    ],
    "frontend": [
        "react", "react.js", "redux", "next.js", "vue", "vue.js", "angular",
        "svelte", "tailwind css", "bootstrap", "material ui", "sass", "webpack",
        "vite", "jquery", "responsive design", "web accessibility",
    ],
    "backend": [
        "node.js", "express", "express.js", "django", "flask", "fastapi",
        "spring boot", "spring", "asp.net", "ruby on rails", "graphql",
        "rest api", "restful api", "microservices", "grpc", "websockets",
    ],
    "databases": [
        "mongodb", "mysql", "postgresql", "postgres", "sqlite", "redis",
        "cassandra", "dynamodb", "oracle", "firebase", "elasticsearch",
        "mssql", "sql server",
    ],
    "cloud_devops": [
        "aws", "azure", "gcp", "google cloud", "docker", "kubernetes", "k8s",
        "terraform", "ansible", "jenkins", "ci/cd", "github actions",
        "gitlab ci", "linux", "nginx", "cloudformation", "serverless",
        "lambda", "ec2", "s3",
    ],
    "ai_ml": [
        "machine learning", "deep learning", "nlp", "natural language processing",
        "computer vision", "tensorflow", "pytorch", "keras", "scikit-learn",
        "pandas", "numpy", "opencv", "llm", "large language models",
        "generative ai", "transformers", "hugging face", "data science",
        "neural networks", "spacy",
    ],
    "tools": [
        "git", "github", "gitlab", "jira", "confluence", "postman",
        "figma", "vs code", "agile", "scrum", "kanban", "unit testing",
        "jest", "pytest", "junit", "selenium", "cypress",
    ],
    "soft_skills": [
        "communication", "leadership", "teamwork", "problem solving",
        "project management", "time management", "mentoring",
        "stakeholder management", "critical thinking",
    ],
}


def all_skills():
    flat = []
    for category, items in SKILLS_TAXONOMY.items():
        flat.extend(items)
    return sorted(set(flat))


def skill_category(skill: str):
    skill = skill.lower()
    for category, items in SKILLS_TAXONOMY.items():
        if skill in items:
            return category
    return "other"
