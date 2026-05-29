<div align="center">

<img src="https://img.shields.io/badge/ATS-Matcher%20Pro-0a66c2?style=for-the-badge&logo=googlechrome&logoColor=white" alt="ATS Matcher Pro" height="40"/>

#  ATS Matcher Pro

### *Stop guessing. Start getting hired.*

An AI-powered Chrome Extension that injects a floating ATS optimization sidebar directly into **LinkedIn**, **Indeed**, and **Internshala** — analyzing your resume against job descriptions in real time using Semantic Embeddings and Generative AI.

<br/>

[![Python](https://img.shields.io/badge/Python-3.10+-3776AB?style=flat-square&logo=python&logoColor=white)](https://python.org)
[![Flask](https://img.shields.io/badge/Flask-Backend-000000?style=flat-square&logo=flask&logoColor=white)](https://flask.palletsprojects.com)
[![Gemini](https://img.shields.io/badge/Gemini-2.5%20Flash-4285F4?style=flat-square&logo=google&logoColor=white)](https://deepmind.google/technologies/gemini)
[![Chrome](https://img.shields.io/badge/Chrome-Extension-FBBC05?style=flat-square&logo=googlechrome&logoColor=black)](https://developer.chrome.com/docs/extensions)
[![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

<br/>

[Features](#-features) · [Architecture](#-system-architecture) · [Installation](#-installation--setup) · [Usage](#-usage) · [Example Output](#-example-output) · [Roadmap](#-roadmap)

---

</div>

##  Features

| Feature | Description |
|---|---|
| 🎯 **ATS Match Score** | Semantic similarity score — not just keyword counting |
| 🧠 **Semantic Resume Analysis** | Context-aware gap detection using Sentence Transformers |
| ✍️ **AI Resume Optimizer** | Gemini 2.5 Flash rewrites bullets in ATS-friendly language |
| 📄 **Cover Letter Generator** | Job-specific cover letters created instantly |
| ⚡ **Parallel Processing** | Simultaneous AI + semantic analysis via ThreadPoolExecutor |
| 📥 **Export Action Plan** | Download bullets, cover letters & recommendations as `.txt` |
| 🌐 **Chrome Integration** | Floating sidebar — no copy-pasting job descriptions |

---

## 🛠️ Tech Stack

<details>
<summary><b>Frontend</b></summary>

- HTML5 / CSS3 / Vanilla JavaScript
- Chrome Extension API (Manifest V3)

</details>

<details>
<summary><b>Backend</b></summary>

- Python 3.10+
- Flask + Flask-CORS
- PyPDF2
- `sentence-transformers`
- `concurrent.futures` (ThreadPoolExecutor)

</details>

<details>
<summary><b>AI & NLP</b></summary>

- **Semantic Analysis** — `all-MiniLM-L6-v2` · Cosine Similarity
- **Generative AI** — Google Gemini 2.5 Flash
- Tasks: Resume bullet generation · Cover letter writing · Skill gap analysis

</details>

---

## System Architecture

```mermaid
graph TD
    classDef frontend fill:#0a66c2,stroke:#004182,color:#fff
    classDef backend  fill:#2e7d32,stroke:#1b5e20,color:#fff
    classDef ai       fill:#f57c00,stroke:#e65100,color:#fff

    A[User on LinkedIn / Indeed / Internshala] -->|Clicks Extension| B(content.js — Injected Sidebar)
    B -->|Uploads PDF & Auto-Scrapes JD| C{Flask API — app.py}

    C -->|Extracts Text| D[PyPDF2 Parser]
    D -->|Spawns Parallel Threads| E{ThreadPoolExecutor}

    E -->|Thread 1: Scoring| F[Sentence Transformers · Cosine Similarity]
    E -->|Thread 2: Generation| G[Google Gemini API]

    G -->|Regex JSON Sanitization| H[Bullets · Cover Letter · Insights]
    F --> I[Semantic Score]

    H --> J((Aggregated JSON))
    I --> J

    J -->|Response| B
    B -->|Renders UI + Export| A

    class A,B frontend
    class C,D,E,F,H,I,J backend
    class G ai
```

---

##  Project Structure

```
ATS-Matcher-Pro/
│
├── backend/
│   ├── app.py               # Flask API entry point
│   ├── ats.py               # ATS scoring & analysis logic
│   ├── parser.py            # PDF text extraction
│   └── requirements.txt     # Python dependencies
│
├── extension/
│   ├── manifest.json        # Chrome Extension config (MV3)
│   ├── content.js           # Injected sidebar logic
│   ├── popup.html           # Extension popup UI
│   ├── popup.js             # Popup interaction logic
│   └── styles.css           # Sidebar styles
│
└── README.md
```

---

##  Installation & Setup

### 1 · Clone the Repository

```bash
git clone https://github.com/yourusername/ATS-Matcher-Pro.git
cd ATS-Matcher-Pro
```

---

### 2 · Backend Setup

```bash
# Create & activate virtual environment
python -m venv venv

# Windows
venv\Scripts\activate

# Mac / Linux
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

---

### 3 · Configure Gemini API Key

Create a `.env` file in the `backend/` directory:

```env
GEMINI_API_KEY=your_api_key_here
```

Or set it as an environment variable:

```bash
# Mac / Linux
export GEMINI_API_KEY=your_api_key_here

# Windows
set GEMINI_API_KEY=your_api_key_here
```

> Get your free API key at [Google AI Studio](https://aistudio.google.com/app/apikey)

---

### 4 · Start the Flask Server

```bash
python app.py
```

Server runs at → `http://127.0.0.1:5000`

> ⏳ **Note:** First launch downloads and caches the embedding model — this takes ~1 minute.

---

### 5 · Load the Chrome Extension

1. Open Chrome and go to `chrome://extensions`
2. Enable **Developer Mode** (top-right toggle)
3. Click **Load Unpacked**
4. Select the `/extension` folder
5. Pin **ATS Matcher Pro** to your toolbar

---

##  Usage

1. Start the Flask backend
2. Open **LinkedIn**, **Indeed**, or **Internshala**
3. Navigate to any job posting
4. Click the ** AI ATS Matcher** button in the sidebar
5. Upload your resume as a **PDF**
6. Click **Analyze & Optimize**
7. Review your results:
   - ATS Compatibility Score
   - Missing Skills & Keywords
   - Optimized Resume Bullets
   - Tailored Cover Letter
8. Click **Export** to download results as `.txt`

---

##  Example Output

**ATS Score**
```
87%
```

**Missing Skills Detected**
```
Docker  ·  AWS  ·  CI/CD  ·  REST APIs
```

**Optimized Resume Bullet**
```
Developed and deployed AI-powered healthcare applications using Flask and PyTorch,
improving prediction accuracy by 15% while serving real-world diagnostic workflows.
```

**Generated Cover Letter**
```
Dear Hiring Manager,

I am excited to apply for the Machine Learning Intern position at [Company].
With hands-on experience in Python, PyTorch, and Flask, I have built and deployed
production-grade AI systems that solve real-world problems...
```

---

##  Roadmap

- [ ] Multi-resume management & version tracking
- [ ] LinkedIn profile optimization
- [ ] Resume keyword heatmap
- [ ] Interview question generator
- [ ] Job recommendation engine
- [ ] PDF export support
- [ ] User authentication dashboard

---

##  Author

**Mohit** — B.Tech in AI & Data Science

*Machine Learning Developer · AI Engineer · Full Stack Developer*

| Project | Description |
|---|---|
| 🧠 **Mindaeye** | AI-powered eye diagnostics |
| 📋 **ATS Matcher Pro** | This project |
| 🤟 **SignLingua** | Sign language recognition system |

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repo
2. Create your branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## ⭐ Support

If this project helped you land a job (or at least a callback):

```
⭐ Star the repository
🍴 Fork and build on it
📢 Share with other job seekers
```

<div align="center">

**Happy Job Hunting 🚀**

</div>
