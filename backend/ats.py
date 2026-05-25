import re
SKILLS = [
    "python",
    "java",
    "c++",
    "javascript",
    "react",
    "nodejs",
    "flask",
    "fastapi",
    "machine learning",
    "deep learning",
    "tensorflow",
    "pytorch",
    "sql",
    "mongodb",
    "docker",
    "aws",
    "git",
    "github",
    "html",
    "css",
    "api",
    "rest api"
]


def clean_text(text):

    text = text.lower()

    text = re.sub(r'[^a-zA-Z0-9+ ]', ' ', text)

    return text



def extract_skills(text):

    text = clean_text(text)

    found_skills = []

    for skill in SKILLS:

        if skill.lower() in text:
            found_skills.append(skill)

    return list(set(found_skills))


def calculate_ats_score(resume_text, jd_text):

    resume_skills = extract_skills(resume_text)

    jd_skills = extract_skills(jd_text)

    matched = list(
        set(resume_skills).intersection(jd_skills)
    )

    missing = list(
        set(jd_skills) - set(resume_skills)
    )

    # weights
    skill_score = 0

    if len(jd_skills) > 0:
        skill_score = (
            len(matched) / len(jd_skills)
        ) * 70

    # keyword similarity
    resume_words = set(
        clean_text(resume_text).split()
    )

    jd_words = set(
        clean_text(jd_text).split()
    )

    keyword_match = len(
        resume_words.intersection(jd_words)
    )

    keyword_score = min(
        (keyword_match / len(jd_words)) * 30,
        30
    )

    final_score = int(
        skill_score + keyword_score
    )

    return {
        "score": final_score,
        "matched_skills": matched,
        "missing_skills": missing
    }